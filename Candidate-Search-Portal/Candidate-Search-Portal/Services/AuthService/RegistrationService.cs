using Candidate_Search_Portal.Common;
using Candidate_Search_Portal.Common.Exceptions;
using Candidate_Search_Portal.DTO;
using Candidate_Search_Portal.Models;
using Candidate_Search_Portal.Repository.AuthRepo;

namespace Candidate_Search_Portal.Services.AuthService.cs
{
    public class RegistrationService : IRegistrationService
    {
        private readonly IRegistrationRepo _registerRepo;
        public RegistrationService(IRegistrationRepo register)
        {
            _registerRepo = register;
        }
        public async Task<ApiResponse<object>> RegisterAsync(RegisterRequest user)
        {
            var userExist = await _registerRepo.GetUsersByEmail(user.Email);

            if (userExist != null)
                throw new ConflictException("User with email already exists");

            var newUser = new User
            {
                Email = user.Email,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(user.Password),
                CreatedAt = DateTime.UtcNow
            };

            var registeredUser = await _registerRepo.RegisterAsync(newUser);

            return ApiResponse<object>.SuccessResponse(
                registeredUser,
                "Successfully registered"
            );
        }
    }
}
