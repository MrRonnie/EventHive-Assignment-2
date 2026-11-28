import { Response } from "express";

type TResponse<T> = {
  statusCode: number;
  message: string;
  data: T;
};

const sendResponse = <T>(res: Response, response: TResponse<T>) => {
  res.status(response.statusCode).json({
    success: true,
    message: response.message,
    data: response.data,
  });
};

export default sendResponse;
