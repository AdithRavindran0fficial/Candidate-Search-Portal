using Candidate_Search_Portal.Common;
using Candidate_Search_Portal.Common.Exceptions;
using Candidate_Search_Portal.Context;
using Candidate_Search_Portal.DTO;
using Candidate_Search_Portal.Models;
using Candidate_Search_Portal.Repository.AuthRepo;

namespace Candidate_Search_Portal.Services.AuthService.cs
{
    public class LoginService : ILoginService
    {
        private readonly ILoginRepo _loginRepo;
        private readonly IJwtTokenGenerator tokenGenerator;
        public LoginService(ILoginRepo loginRepo,IJwtTokenGenerator tokenGenerator)
        {
            _loginRepo = loginRepo;
            this.tokenGenerator = tokenGenerator;
        }
        public async Task<ApiResponse<LoginResponse>> LoginAsync(LoginRequest request)
        {
            var UserExist = await _loginRepo.GetUser(request.Email);
            if (UserExist == null) throw new NotFoundException("User doesnt exists");
            var password = BCrypt.Net.BCrypt.Verify(request.Password, UserExist.PasswordHash);
            if (password)
            {

                var response = new LoginResponse
                {
                    Email = UserExist.Email,
                    Token = tokenGenerator.GenerateToken(UserExist),
                    TokenExpires = DateTime.UtcNow.AddMinutes(60),
                     UserId = UserExist.UserId

                };
                await _loginRepo.UpdateLastLoginAsync(UserExist);
                return ApiResponse<LoginResponse>.SuccessResponse(response, "Successfully Login");
            }
            throw new UnauthorizedAccessException("Password incorrect");
        }

       
    }
}
