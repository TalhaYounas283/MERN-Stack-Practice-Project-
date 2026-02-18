export const errorMiddleware = (err: any, req: any, res: any, next: any) => {
  if (err.isOperational) {
    return res.status(err.statusCode).json({ message: err.message });
  }

  console.error("ERROR", err);
  res.status(500).json({ message: "Internal Server Error" });
};
