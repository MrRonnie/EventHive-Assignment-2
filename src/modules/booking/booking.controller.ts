import { Request, Response } from "express";
import { AppError } from "../../utils/AppError";
import sendResponse from "../../utils/sendResponse";
import { bookingService } from "./booking.service";

const createBooking = async (req: Request, res: Response) => {
  const { event_id, tickets_booked } = req.body;

  const user_id = req.user!.id;

  if ([event_id, tickets_booked].some((field) => !field)) {
    throw new AppError(400, "All are required field");
  }
  if (event_id === undefined || tickets_booked === undefined) {
    throw new AppError(400, "All are required field");
  }

  const result = await bookingService.createBooking(
    event_id,
    user_id,
    tickets_booked,
  );

  sendResponse(res, {
    statusCode: 201,
    message: "Tickets booked successfully",
    data: result,
  });
};

const getUserBookings = async (req: Request, res: Response) => {
  const userId = req.user!.id;

  const result = await bookingService.getUserBookings(userId);
  sendResponse(res, {
    statusCode: 200,
    message: "Bookings retrieved successfully",
    data: result,
  });
};

const cancelBooking = async (req: Request, res: Response) => {
  const idParam = req.params.id;
  const id = Number(idParam);

  if (Number.isNaN(id)) {
    throw new AppError(400, "Invalid id");
  }

  const userId = req.user!.id;

  const result = await bookingService.cancelBooking(id, userId);

  sendResponse(res, {
    statusCode: 200,
    message: "Booking cancelled successfully",
    data: result,
  });
};

export const bookingController = {
  createBooking,
  getUserBookings,
  cancelBooking,
};
