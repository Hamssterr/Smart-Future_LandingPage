import * as z from "zod";

export const productConsultationSchema = z.object({
  name: z.string().min(2, { message: "Vui lòng nhập họ tên" }),
  phone: z.string().min(10, { message: "Số điện thoại không hợp lệ" }),
  email: z.string().email({ message: "Email không hợp lệ" }),
  category: z.string().min(1, { message: "Vui lòng chọn danh mục" }),
  productName: z.string().min(1, { message: "Vui lòng nhập tên sản phẩm" }),
  budget: z.string().min(1, { message: "Vui lòng chọn mức ngân sách" }),
  message: z.string().optional(),
});

export const serviceRequestSchema = z.object({
  name: z.string().min(2, { message: "Vui lòng nhập họ tên" }),
  phone: z.string().min(10, { message: "Số điện thoại không hợp lệ" }),
  email: z.string().email({ message: "Email không hợp lệ" }),
  deviceType: z.string().min(1, { message: "Vui lòng nhập loại thiết bị" }),
  deviceModel: z.string().min(1, { message: "Vui lòng nhập dòng máy" }),
  serviceType: z.string().min(1, { message: "Vui lòng chọn loại dịch vụ" }),
  issueDescription: z
    .string()
    .min(10, { message: "Vui lòng mô tả chi tiết lỗi (ít nhất 10 ký tự)" }),
  preferredTime: z.date().optional(),
});
