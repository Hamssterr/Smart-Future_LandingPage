"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

import { productConsultationSchema } from "@/lib/contact-validations";
import { ProductConsultationFormValues } from "@/types/contact";
import { ContactFormCard } from "./contact-form-card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const productCategories = [
  { label: "Điện thoại", value: "smartphone" },
  { label: "Máy tính bảng", value: "tablet" },
  { label: "Laptop / MacBook", value: "laptop" },
  { label: "Đồng hồ thông minh", value: "watch" },
  { label: "Tai nghe / Âm thanh", value: "audio" },
  { label: "Nhà thông minh", value: "smarthome" },
];

const budgetRanges = [
  { label: "Dưới 10.000.000 VNĐ", value: "under-10m" },
  { label: "10.000.000 - 20.000.000 VNĐ", value: "10m-20m" },
  { label: "20.000.000 - 30.000.000 VNĐ", value: "20m-30m" },
  { label: "Trên 30.000.000 VNĐ", value: "above-30m" },
];

export function ProductConsultationForm() {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ProductConsultationFormValues>({
    resolver: zodResolver(productConsultationSchema),
    defaultValues: {
      category: "",
      budget: "",
    },
  });

  const onSubmit = async (data: ProductConsultationFormValues) => {
    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log("Dữ liệu form:", data);

    toast.success("Gửi yêu cầu thành công!", {
      description:
        "Đội ngũ tư vấn sẽ liên hệ với bạn trong thời gian sớm nhất.",
    });

    reset();
    setIsLoading(false);
  };

  return (
    <ContactFormCard
      title="Đăng ký tư vấn sản phẩm"
      description="Để lại thông tin, đội ngũ của chúng tôi sẽ hỗ trợ bạn chọn sản phẩm công nghệ thông minh phù hợp nhất.">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">
              Họ và tên <span className="text-red-500">*</span>
            </Label>
            <Input
              id="name"
              placeholder="Ví dụ: Nguyễn Văn A"
              {...register("name")}
            />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">
              Số điện thoại <span className="text-red-500">*</span>
            </Label>
            <Input
              id="phone"
              placeholder="Ví dụ: 0912345678"
              {...register("phone")}
            />
            {errors.phone && (
              <p className="text-sm text-red-500">{errors.phone.message}</p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">
            Email <span className="text-red-500">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="Ví dụ: nguyenvana@example.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="category">
              Danh mục sản phẩm <span className="text-red-500">*</span>
            </Label>
            <Select
              onValueChange={(value) =>
                setValue("category", value as string, { shouldValidate: true })
              }>
              <SelectTrigger id="category">
                <SelectValue placeholder="Chọn danh mục sản phẩm" />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                {productCategories.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.category && (
              <p className="text-sm text-red-500">{errors.category.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="budget">
              Ngân sách dự kiến <span className="text-red-500">*</span>
            </Label>
            <Select
              onValueChange={(value) =>
                setValue("budget", value as string, { shouldValidate: true })
              }>
              <SelectTrigger id="budget">
                <SelectValue placeholder="Chọn khoảng ngân sách" />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                {budgetRanges.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.budget && (
              <p className="text-sm text-red-500">{errors.budget.message}</p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="productName">
            Sản phẩm quan tâm <span className="text-red-500">*</span>
          </Label>
          <Input
            id="productName"
            placeholder="Ví dụ: iPhone 15 Pro Max, Apple Watch, Galaxy Watch..."
            {...register("productName")}
          />
          {errors.productName && (
            <p className="text-sm text-red-500">{errors.productName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">Nội dung cần tư vấn</Label>
          <Textarea
            id="message"
            placeholder="Bạn có yêu cầu, nhu cầu sử dụng hoặc câu hỏi cụ thể nào không?"
            className="min-h-[100px]"
            {...register("message")}
          />
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full rounded-full text-base"
          disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
          Gửi yêu cầu tư vấn
        </Button>
      </form>
    </ContactFormCard>
  );
}
