import { Request, Response } from "express";
const permissionController = {
  getModulePermissions: async (req: Request, res: Response) => {
    try {
      res.status(201).json({
        message: "Module permissions retrieved successfully",
        success: true,
        data: [
          {
            name: "dashboard",
            key: "dashboard",
            title: "Dashboard",
            link: "/dashboard",
            subMenu: [
              {
                name: "overview",
                title: "Overview",
                link: "/dashboard/list",
                key: "list",
              },
            ],
          },
          {
            name: "product",
            key: "product",
            title: "Product Management",
            link: "/product",
            subMenu: [
              {
                name: "product-listing",
                title: "Product List",
                link: "/product/list",
                key: "list",
              },
              {
                name: "product-listing",
                title: "Product List",
                link: "/product/list",
                key: "list",
              },
            ],
          },
        ],
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to fetch permissions";
      res.status(500).json({ message });
    }
  },
};

export default permissionController;
