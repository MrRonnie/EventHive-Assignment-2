import { Request, Response } from "express";
import { AppError } from "../../utils/AppError";
import { eventService } from "./event.service";
import sendResponse from "../../utils/sendResponse";

const createEvent = async (req: Request, res: Response) => {
  const { title, description, category, date, location, total_seats, price } =
    req.body;

  const organizer_id = req.user!.id;

  if ([title, description, category, date, location].some((field) => !field)) {
    throw new AppError(400, "All are required field");
  }

  if (total_seats === undefined || price === undefined) {
    throw new AppError(400, "All are required field");
  }

  const result = await eventService.createEvent(
    title,
    description,
    category,
    date,
    location,
    total_seats,
    price,
    organizer_id,
  );

  sendResponse(res, {
    statusCode: 201,
    message: "Event created successfully",
    data: result,
  });
};

const getAllEvents = async (req: Request, res: Response) => {
  const search = req.query.search as string | undefined;

  const result = await eventService.getAllEvents(search);
  sendResponse(res, {
    statusCode: 200,
    message: "Events retrieved successfully",
    data: result,
  });
};

const getEventById = async (req: Request, res: Response) => {
  const idParam = req.params.id;
  const id = Number(idParam);

  if (Number.isNaN(id)) {
    throw new AppError(400, "Invalid id");
  }

  const result = await eventService.getEventById(id);

  sendResponse(res, {
    statusCode: 200,
    message: "Event retrieved successfully",
    data: result,
  });
};

export const eventController = {
  createEvent,
  getAllEvents,
  getEventById,
};
