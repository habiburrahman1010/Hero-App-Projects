import React from 'react';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router-dom";

import Root from '../Root/Root';
import Home from '../Home/Home';






export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    children: [
            {
                index: true,
                path: "/",
                Component:Home
            }
        ]
  },
]);