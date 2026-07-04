"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2, CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

import { unifiedContactSchema } from "@/lib/contact-validations";
import { UnifiedContactFormValues } from "@/types/contact";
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
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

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

const serviceTypes = [
  { label: "Sửa chữa", value: "repair" },
  { label: "Bảo hành", value: "warranty" },
  { label: "Kiểm tra thiết bị", value: "inspection" },
  { label: "Thay pin", value: "battery" },
  { label: "Thay màn hình", value: "screen" },
  { label: "Khác", value: "other" },
];

export function UnifiedContactForm() {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<UnifiedContactFormValues>({
    resolver: zodResolver(unifiedContactSchema),
    defaultValues: {
      requestType: "consultation",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const requestType = watch("requestType");
  const preferredTime = watch("preferredTime");

  const onSubmit = async (data: UnifiedContactFormValues) => {
    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log("Dữ liệu form:", data);

    toast.success("Gửi yêu cầu thành công!", {
      description:
        "Đội ngũ hỗ trợ của chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.",
    });

    reset();
    setIsLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="rounded-3xl border border-border/60 bg-white p-6 shadow-sm dark:bg-slate-950 sm:p-10">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          Liên hệ với chúng tôi
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400 sm:text-base">
          Vui lòng cung cấp một số thông tin để chúng tôi có thể hỗ trợ bạn tốt
          nhất.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="firstName">
              Họ <span className="text-red-500">*</span>
            </Label>
            <Input
              id="firstName"
              placeholder="Nguyễn"
              {...register("firstName")}
            />
            {errors.firstName && (
              <p className="text-sm text-red-500">{errors.firstName.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="lastName">
              Tên <span className="text-red-500">*</span>
            </Label>
            <Input
              id="lastName"
              placeholder="Văn A"
              {...register("lastName")}
            />
            {errors.lastName && (
              <p className="text-sm text-red-500">{errors.lastName.message}</p>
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
            placeholder="nguyenvana@example.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">
            Số điện thoại <span className="text-red-500">*</span>
          </Label>
          <Input id="phone" placeholder="0912345678" {...register("phone")} />
          {errors.phone && (
            <p className="text-sm text-red-500">{errors.phone.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="requestType">
            Loại yêu cầu <span className="text-red-500">*</span>
          </Label>
          <Select
            value={requestType}
            onValueChange={(value) => {
              setValue("requestType", value as "consultation" | "service", {
                shouldValidate: true,
              });
            }}>
            <SelectTrigger id="requestType">
              <SelectValue placeholder="Chọn loại yêu cầu" />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="consultation">Tư vấn sản phẩm</SelectItem>
              <SelectItem value="service">Hỗ trợ & Bảo hành</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* --- CONDITIONAL FIELDS: CONSULTATION --- */}
        {requestType === "consultation" && (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="category">
                  Danh mục sản phẩm <span className="text-red-500">*</span>
                </Label>
                <Select
                  onValueChange={(value) =>
                    setValue("category", value as string, {
                      shouldValidate: true,
                    })
                  }>
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Chọn danh mục" />
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    {productCategories.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {/* @ts-ignore */}
                {errors.category && (
                  <p className="text-sm text-red-500">
                    {/* @ts-ignore */}
                    {errors.category.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="budget">
                  Ngân sách <span className="text-red-500">*</span>
                </Label>
                <Select
                  onValueChange={(value) =>
                    setValue("budget", value as string, {
                      shouldValidate: true,
                    })
                  }>
                  <SelectTrigger id="budget">
                    <SelectValue placeholder="Chọn ngân sách" />
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    {budgetRanges.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {/* @ts-ignore */}
                {errors.budget && (
                  <p className="text-sm text-red-500">
                    {/* @ts-ignore */}
                    {errors.budget.message}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="productName">
                Sản phẩm quan tâm <span className="text-red-500">*</span>
              </Label>
              <Input
                id="productName"
                placeholder="Ví dụ: iPhone 15 Pro Max"
                {...register("productName")}
              />
              {/* @ts-ignore */}
              {errors.productName && (
                <p className="text-sm text-red-500">
                  {/* @ts-ignore */}
                  {errors.productName.message}
                </p>
              )}
            </div>
          </>
        )}

        {/* --- CONDITIONAL FIELDS: SERVICE --- */}
        {requestType === "service" && (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="deviceType">
                  Loại thiết bị <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="deviceType"
                  placeholder="Ví dụ: Điện thoại, Laptop"
                  {...register("deviceType")}
                />
                {/* @ts-ignore */}
                {errors.deviceType && (
                  <p className="text-sm text-red-500">
                    {/* @ts-ignore */}
                    {errors.deviceType.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="deviceModel">
                  Dòng máy <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="deviceModel"
                  placeholder="Ví dụ: MacBook Pro M2"
                  {...register("deviceModel")}
                />
                {/* @ts-ignore */}
                {errors.deviceModel && (
                  <p className="text-sm text-red-500">
                    {/* @ts-ignore */}
                    {errors.deviceModel.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="serviceType">
                  Loại dịch vụ <span className="text-red-500">*</span>
                </Label>
                <Select
                  onValueChange={(value) =>
                    setValue("serviceType", value as string, {
                      shouldValidate: true,
                    })
                  }>
                  <SelectTrigger id="serviceType">
                    <SelectValue placeholder="Chọn dịch vụ" />
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    {serviceTypes.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {/* @ts-ignore */}
                {errors.serviceType && (
                  <p className="text-sm text-red-500">
                    {/* @ts-ignore */}
                    {errors.serviceType.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col space-y-2">
                <Label htmlFor="preferredTime">
                  Thời gian liên hệ (Không bắt buộc)
                </Label>
                <Popover>
                  <PopoverTrigger
                    render={
                      <Button
                        id="preferredTime"
                        type="button"
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !preferredTime && "text-muted-foreground",
                        )}>
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {preferredTime ? (
                          format(preferredTime as Date, "dd/MM/yyyy")
                        ) : (
                          <span>Chọn ngày</span>
                        )}
                      </Button>
                    }
                  />
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={preferredTime as Date | undefined}
                      onSelect={(date) =>
                        setValue("preferredTime", date, {
                          shouldValidate: true,
                        })
                      }
                      disabled={(date) => date < new Date()}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </>
        )}

        {/* COMMON FIELD */}
        <div className="space-y-2">
          <Label htmlFor="message">
            {requestType === "consultation"
              ? "Nội dung cần tư vấn"
              : "Mô tả chi tiết lỗi"}
            {requestType === "service" && (
              <span className="text-red-500"> *</span>
            )}
          </Label>
          <Textarea
            id="message"
            placeholder={
              requestType === "consultation"
                ? "Ghi chú thêm về yêu cầu của bạn (nếu có)"
                : "Mô tả chi tiết vấn đề bạn đang gặp phải..."
            }
            className="min-h-[100px]"
            {...register("message")}
          />
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full text-base font-semibold"
          disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
          GỬI YÊU CẦU
        </Button>
      </form>
    </motion.div>
  );
}
