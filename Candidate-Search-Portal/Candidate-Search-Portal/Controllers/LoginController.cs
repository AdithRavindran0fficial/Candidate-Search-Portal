using Candidate_Search_Portal.DTO;
using Candidate_Search_Portal.Services.AuthService;
using Candidate_Search_Portal.Services.AuthService.cs;
using Microsoft.AspNetCore.Mvc;

namespace Candidate_Search_Portal.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LoginController : ControllerBase
    {
        private readonly ILoginService _loginService;

        public LoginController(ILoginService loginService)
        {
            _loginService = loginService;
        }

        [HttpPost]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            var result = await _loginService.LoginAsync(request);

            return Ok(result);
        }
    }
}