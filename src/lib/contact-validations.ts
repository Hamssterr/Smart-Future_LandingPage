import * as z from "zod";

const commonFields = {
  firstName: z.string().min(2, { message: "Vui lòng nhập tên" }),
  lastName: z.string().min(2, { message: "Vui lòng nhập họ" }),
  phone: z.string().min(10, { message: "Số điện thoại không hợp lệ" }),
  email: z.string().email({ message: "Email không hợp lệ" }),
  message: z.string().optional(),
};

export const unifiedContactSchema = z.discriminatedUnion("requestType", [
  z.object({
    requestType: z.literal("consultation"),
    ...commonFields,
    category: z.string().min(1, { message: "Vui lòng chọn danh mục" }),
    productName: z.string().min(1, { message: "Vui lòng nhập tên sản phẩm" }),
    budget: z.string().min(1, { message: "Vui lòng chọn mức ngân sách" }),
  }),
  z.object({
    requestType: z.literal("service"),
    ...commonFields,
    deviceType: z.string().min(1, { message: "Vui lòng nhập loại thiết bị" }),
    deviceModel: z.string().min(1, { message: "Vui lòng nhập dòng máy" }),
    serviceType: z.string().min(1, { message: "Vui lòng chọn loại dịch vụ" }),
    preferredTime: z.date().optional(),
  }),
]);
