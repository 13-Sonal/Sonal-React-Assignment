  import { useForm } from "react-hook-form";
  import React from "react";
  import { yupResolver } from "@hookform/resolvers/yup";
  import { useNavigate, useParams } from "@tanstack/react-router";
  import * as yup from "yup";
  import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
  import {  updateUser } from "../api/userApi";
  import { getUserById } from "../api/userApi";
  import type { User } from "../types/user";

  const schema = yup.object({
    first_name: yup.string().required().min(3).max(10),
    last_name: yup.string().required().min(3).max(10),
    email: yup.string().required().email(),
    contact_number: yup
      .string()
      .required()
      .matches(/^[0-9]{10}$/, "Must be 10 digits"),
    address: yup.string().required().max(50),
  }).required();

  type FormData = yup.InferType<typeof schema>;

  export default function EditUser() {
    const { id } = useParams({ from: "/user/$id/edit" });
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const { data: user, isLoading } = useQuery<User>({
      queryKey: ["user", id],
      queryFn: () => getUserById(id),
    });

    const {
      register,
      handleSubmit,
      reset,
      formState: { errors },
    } = useForm<FormData>({
      resolver: yupResolver(schema),
    });

    React.useEffect(() => {
      if (user) {
        reset(user);
      }
    }, [user, reset]);

    const mutation = useMutation({
      mutationFn: (data: FormData) => updateUser(id, data),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["users"] });
        navigate({ to: "/index" });
      },
    });

    const onSubmit = (data: FormData) => {
      mutation.mutate(data);
    };

    if (isLoading) return <p>Loading...</p>;

    return (
      <div style={{ maxWidth: 500, margin: "0 auto" }}>
        <h2>Edit User</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div>
            <input placeholder="First Name" {...register("first_name")} />
            <p style={{ color: "red" }}>{errors.first_name?.message}</p>
          </div>

          <div>
            <input placeholder="Last Name" {...register("last_name")} />
            <p style={{ color: "red" }}>{errors.last_name?.message}</p>
          </div>

          <div>
            <input placeholder="Email" {...register("email")} />
            <p style={{ color: "red" }}>{errors.email?.message}</p>
          </div>

          <div>
            <input
              placeholder="Contact Number"
              {...register("contact_number")}
            />
            <p style={{ color: "red" }}>{errors.contact_number?.message}</p>
          </div>

          <div>
            <input placeholder="Address" {...register("address")} />
            <p style={{ color: "red" }}>{errors.address?.message}</p>
          </div>

          <button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? "Updating..." : "Update"}
          </button>
        </form>
      </div>
    );
  }