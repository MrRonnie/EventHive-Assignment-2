"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const event_controller_1 = require("./event.controller");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const eventRouter = (0, express_1.Router)();
eventRouter.post("/", auth_middleware_1.authMiddleware.verifyToken, auth_middleware_1.authMiddleware.authorizedRoles("organizer"), event_controller_1.eventController.createEvent);
eventRouter.get("/", event_controller_1.eventController.getAllEvents);
eventRouter.get("/:id", event_controller_1.eventController.getEventById);
eventRouter.patch("/:id", auth_middleware_1.authMiddleware.verifyToken, auth_middleware_1.authMiddleware.authorizedRoles("organizer"), event_controller_1.eventController.updateEvent);
eventRouter.delete("/:id", auth_middleware_1.authMiddleware.verifyToken, auth_middleware_1.authMiddleware.authorizedRoles("organizer"), event_controller_1.eventController.deleteEvent);
exports.default = eventRouter;
//# sourceMappingURL=event.route.js.map