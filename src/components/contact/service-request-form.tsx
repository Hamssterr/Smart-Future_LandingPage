"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Calendar as CalendarIcon, Loader2 } from "lucide-react";
import { format } from "date-fns";

import { serviceRequestSchema } from "@/lib/contact-validations";
import { ServiceRequestFormValues } from "@/types/contact";
import { ContactFormCard } from "./contact-form-card";
import { cn } from "@/lib/utils";

import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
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

const serviceTypes = [
  { label: "Sửa chữa", value: "repair" },
  { label: "Bảo hành", value: "warranty" },
  { label: "Kiểm tra thiết bị", value: "inspection" },
  { label: "Thay pin", value: "battery" },
  { label: "Thay màn hình", value: "screen" },
  { label: "Khác", value: "other" },
];

export function ServiceRequestForm() {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<ServiceRequestFormValues>({
    resolver: zodResolver(serviceRequestSchema),
    defaultValues: {
      serviceType: "",
    },
  });

  const preferredTime = watch("preferredTime");

  const onSubmit = async (data: ServiceRequestFormValues) => {
    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log("Dữ liệu form:", data);

    toast.success("Gửi yêu cầu thành công!", {
      description: "Nhân viên kỹ thuật sẽ liên hệ với bạn để xác nhận lịch.",
    });

    reset();
    setIsLoading(false);
  };

  return (
    <ContactFormCard
      title="Đăng ký sửa chữa & bảo hành"
      description="Gửi thông tin thiết bị và yêu cầu dịch vụ. Đội ngũ kỹ thuật sẽ liên hệ với bạn trong thời gian sớm nhất.">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="s-name">
              Họ và tên <span className="text-red-500">*</span>
            </Label>
            <Input
              id="s-name"
              placeholder="Ví dụ: Nguyễn Văn A"
              {...register("name")}
            />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="s-phone">
              Số điện thoại <span className="text-red-500">*</span>
            </Label>
            <Input
              id="s-phone"
              placeholder="Ví dụ: 0912345678"
              {...register("phone")}
            />
            {errors.phone && (
              <p className="text-sm text-red-500">{errors.phone.message}</p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="s-email">
            Email <span className="text-red-500">*</span>
          </Label>
          <Input
            id="s-email"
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
            <Label htmlFor="s-deviceType">
              Loại thiết bị <span className="text-red-500">*</span>
            </Label>
            <Input
              id="s-deviceType"
              placeholder="Ví dụ: iPhone, MacBook, iPad"
              {...register("deviceType")}
            />
            {errors.deviceType && (
              <p className="text-sm text-red-500">
                {errors.deviceType.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="s-deviceModel">
              Model thiết bị <span className="text-red-500">*</span>
            </Label>
            <Input
              id="s-deviceModel"
              placeholder="Ví dụ: iPhone 15 Pro Max"
              {...register("deviceModel")}
            />
            {errors.deviceModel && (
              <p className="text-sm text-red-500">
                {errors.deviceModel.message}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="s-serviceType">
            Loại dịch vụ <span className="text-red-500">*</span>
          </Label>
          <Select
            onValueChange={(value) =>
              setValue("serviceType", value as string, {
                shouldValidate: true,
              })
            }>
            <SelectTrigger id="s-serviceType">
              <SelectValue placeholder="Chọn loại dịch vụ" />
            </SelectTrigger>
            <SelectContent>
              {serviceTypes.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.serviceType && (
            <p className="text-sm text-red-500">{errors.serviceType.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="s-issueDescription">
            Mô tả vấn đề <span className="text-red-500">*</span>
          </Label>
          <Textarea
            id="s-issueDescription"
            placeholder="Vui lòng mô tả chi tiết lỗi hoặc nhu cầu sửa chữa"
            className="min-h-[100px]"
            {...register("issueDescription")}
          />
          {errors.issueDescription && (
            <p className="text-sm text-red-500">
              {errors.issueDescription.message}
            </p>
          )}
        </div>

        <div className="flex flex-col space-y-2">
          <Label htmlFor="s-preferredTime">Thời gian liên hệ mong muốn</Label>

          <Popover>
            <PopoverTrigger
              render={
                <Button
                  id="s-preferredTime"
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
                    <span>Chọn ngày liên hệ</span>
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

        <Button
          type="submit"
          size="lg"
          className="w-full rounded-full text-base"
          disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
          Gửi yêu cầu dịch vụ
        </Button>
      </form>
    </ContactFormCard>
  );
}
