export interface ResponseApi<T>{
    messege: string
    data?: T
} // dùng generic type để khi lấy api respone không cần phải khai báo riêng cho từng response