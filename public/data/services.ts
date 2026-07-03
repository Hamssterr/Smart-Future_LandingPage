import { ServiceCategory } from "../../src/types/service";

export const serviceCategories: ServiceCategory[] = [
  {
    id: "iphone",
    title: "Sửa chữa iPhone",
    description: "Pin, Màn hình, Main-Board, Camera",
    image: "/Image/iphone-fix.png", // Replace with real image if provided
    prices: [
      {
        id: "ip-1",
        name: "Thay màn hình iPhone 15 Pro Max",
        description: "Linh kiện chính hãng Apple",
        price: 8500000,
      },
      {
        id: "ip-2",
        name: "Thay mặt kính lưng iPhone 15 Pro Max",
        description: "Linh kiện chính hãng Apple",
        price: 4200000,
      },
      {
        id: "ip-3",
        name: "Thay pin iPhone 14 Pro Max",
        description: "Pin chính hãng dung lượng cao",
        price: 2100000,
      },
      {
        id: "ip-4",
        name: "Thay màn hình iPhone 13",
        description: "Linh kiện chính hãng Apple",
        price: 6200000,
      },
    ],
  },
  {
    id: "ipad",
    title: "Sửa chữa iPad",
    description: "Pin, Màn hình, Main-Board",
    image: "/Image/ipad-fix.png",
    prices: [
      {
        id: "ipad-1",
        name: "Đổi máy iPad Pro M4 13-inch",
        description: "Đổi máy mới (Trường hợp hư hỏng nặng)",
        price: 15500000,
      },
      {
        id: "ipad-2",
        name: "Đổi máy iPad Air M2",
        description: "Đổi máy mới (Trường hợp hư hỏng nặng)",
        price: 9200000,
      },
      {
        id: "ipad-3",
        name: "Thay pin iPad Gen 10",
        description: "Pin chính hãng",
        price: 2500000,
      },
    ],
  },
  {
    id: "macbook",
    title: "Sửa chữa Macbook",
    description: "Main Board MacBook, Pin, Màn hình",
    image: "/Image/macbook-fix.png",
    prices: [
      {
        id: "mac-1",
        name: "Thay màn hình MacBook Pro 16 M3 Max",
        description: "Cụm màn hình Liquid Retina XDR",
        price: 18500000,
      },
      {
        id: "mac-2",
        name: "Thay Logic Board MacBook Air M2",
        description: "Mainboard thay thế",
        price: 11000000,
      },
      {
        id: "mac-3",
        name: "Thay pin MacBook Pro 14 M1",
        description: "Cụm pin và bàn phím (Top Case)",
        price: 5800000,
      },
    ],
  },
  {
    id: "watch",
    title: "Sửa chữa Watch",
    description: "Đổi máy Watch",
    image: "/Image/watch-fix.png",
    prices: [
      {
        id: "watch-1",
        name: "Đổi máy Apple Watch Ultra 2",
        description: "Dịch vụ đổi thân máy mới",
        price: 9500000,
      },
      {
        id: "watch-2",
        name: "Đổi máy Apple Watch Series 9",
        description: "Dịch vụ đổi thân máy mới",
        price: 5200000,
      },
      {
        id: "watch-3",
        name: "Thay pin Apple Watch SE",
        description: "Pin chính hãng",
        price: 1800000,
      },
    ],
  },
  {
    id: "airpods",
    title: "Sửa chữa AirPods",
    description: "Đổi máy AirPods",
    image: "/Image/airpod-fix.png",
    prices: [
      {
        id: "ap-1",
        name: "Đổi tai nghe lẻ AirPods Pro 2",
        description: "Bên trái hoặc phải",
        price: 2200000,
      },
      {
        id: "ap-2",
        name: "Đổi hộp sạc AirPods Pro 2",
        description: "Hộp sạc MagSafe (USB-C)",
        price: 2500000,
      },
      {
        id: "ap-3",
        name: "Đổi tai nghe lẻ AirPods 3",
        description: "Bên trái hoặc phải",
        price: 1500000,
      },
    ],
  },
];
