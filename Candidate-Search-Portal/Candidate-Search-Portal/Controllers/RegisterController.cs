using Candidate_Search_Portal.DTO;
using Candidate_Search_Portal.Services.AuthService.cs;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Candidate_Search_Portal.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class RegisterController : ControllerBase
    {
        private readonly IRegistrationService registrationService;
        public RegisterController(IRegistrationService registration)
        {
            registrationService = registration;
        }
        [HttpPost]
        public async Task<IActionResult> RegisterUser([FromBody]RegisterRequest req)
        {
            var result = await registrationService.RegisterAsync(req);
            return StatusCode(201, result);
        }
    }
}
