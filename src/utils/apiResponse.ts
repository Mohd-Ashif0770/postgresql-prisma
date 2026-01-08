export class ApiResponse {
    static success<T>(
          message: string = "Success",
          data?: T,          
        ) {
        return {
            success: true,
            message,
            data,
        };
    }

    static error(
        message: string = "Error occurred", 
        errorDetails?: unknown,
    ) {
        return {
            success: false,
            message,
            errorDetails,
        };
    }
}