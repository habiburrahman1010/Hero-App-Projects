import React from 'react';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router-dom";

import Root from '../Root/Root';
import Home from '../Home/Home';
import AllApps from '../AllApps/AllApps';
import Appdetails from '../AppDetails/Appdetails';
import Installed from '../Installed/Installed';






export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    children: [
            {
                index: true,
                path: "/",
                 loader: () => fetch("AppData.json"),
                Component:Home
            },
            {
                path:"/apps",
                loader: () => fetch("AllData.json"),
                Component:AllApps
            },
            {
              path:"/appdetails/:id",
               loader: () => fetch("AllData.json"),
              Component:Appdetails
            },
            {
              path:"/installed",
               loader: () => fetch("AllData.json"),
              Component:Installed
            }
        ]
  },
]);