using Candidate_Search_Portal.Common.Exceptions;
using System.Net;
using System.Text.Json;

namespace Candidate_Search_Portal.Common.CustomMiddleware
{
    public class ExceptionMiddleware
    {
        private readonly RequestDelegate _next;
        private ILogger<ExceptionMiddleware> _logger;
        public ExceptionMiddleware(RequestDelegate next,ILogger<ExceptionMiddleware> logging)
        {
            _next = next;
            _logger = logging;
        }

        public async Task InvokeAsync(HttpContext context)
        {
            try
            {
                await _next(context);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "An unhandled exception occurred");

                await HandleExecption(ex, context);

            }
        }

        private static async Task HandleExecption(Exception ex,HttpContext context)
        {
            var statusCode = ex switch
            {
                NotFoundException => HttpStatusCode.NotFound,
                ConflictException => HttpStatusCode.Conflict,
                BadRequestException=> HttpStatusCode.BadRequest,
                UnauthorizedAccessException=>HttpStatusCode.Unauthorized,
                _=> HttpStatusCode.InternalServerError
                
            };
            var message = string.Empty;
            if ((int)statusCode == 500)
            {
                message = "An unexcepted error occured";
            }
            else
            {
                message = ex.Message;
            }

            var response = ApiResponse<object>.FailureResponse(message, new List<string> { message });

            context.Response.ContentType = "application/json";
            context.Response.StatusCode = (int)statusCode;

            await context.Response.WriteAsync(JsonSerializer.Serialize(response));


        }
    }
}
