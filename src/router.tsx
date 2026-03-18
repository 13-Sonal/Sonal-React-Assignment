import { createRouter, createRoute, createRootRoute } from "@tanstack/react-router";
import Root from './routes/__root'
import CreateUser from './routes/index'
import UserList from './routes/users.index'
import EditUser from './routes/users.$id.edit'
import PostList from './pages/PostsList'

const rootRoute = createRootRoute({
  component: Root,
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: CreateUser,
});

const usersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/index",
  component: UserList,
});

const editRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/user/$id/edit",
  component: EditUser,
});

const postsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/posts",
  component: PostList,
});


const routeTree = rootRoute.addChildren([
  indexRoute, 
  usersRoute,
  editRoute,
  postsRoute
])

export const router = createRouter({ routeTree });
