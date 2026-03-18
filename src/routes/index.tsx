import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "@tanstack/react-router";
import * as yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createUser } from "../api/userApi";
import type { User } from "../types/user";

const schema = yup.object({
  first_name: yup.string().required("First Name is required").min(3).max(10),
  last_name: yup.string().required("Last Name is required").min(3).max(10),
  email: yup.string().required("Email is required").email(),
  contact_number: yup
    .string()
    .required("Contact Number is required")
    .matches(/^[0-9]{10}$/, "Must be 10 digits"),
  address: yup.string().required("Address is required").max(50),
}).required();

type FormData = yup.InferType<typeof schema>;

export default function CreateUser() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { register, handleSubmit, reset, formState: { errors } } =
    useForm<FormData>({
      resolver: yupResolver(schema),
    });

  const mutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      reset();
      navigate({ to: "/index" });
    },
  });

  const onSubmit = (data: FormData) => {
    mutation.mutate(data as Omit<User, "id">);
  };

  return (
    <div style={{ maxWidth: 500, margin: "0 auto" }}>
      <h2>Create User</h2>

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
          <input placeholder="Contact Number" {...register("contact_number")} />
          <p style={{ color: "red" }}>{errors.contact_number?.message}</p>
        </div>

        <div>
          <input placeholder="Address" {...register("address")} />
          <p style={{ color: "red" }}>{errors.address?.message}</p>
        </div>

        <button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? "Saving..." : "Submit"}
        </button>
      </form>
    </div>
  );
}