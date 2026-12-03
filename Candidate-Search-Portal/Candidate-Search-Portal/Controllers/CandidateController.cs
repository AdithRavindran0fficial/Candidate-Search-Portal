using Candidate_Search_Portal.Services.CandidateService;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace Candidate_Search_Portal.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class CandidateController : ControllerBase
    {
        private readonly IGetCandidateService _candidateService;

        public CandidateController(IGetCandidateService candidateService)
        {
            _candidateService = candidateService;
        }

        [HttpGet("search")]
        public async Task<IActionResult> GetCandidates(
            [FromQuery] string? search,
            [FromQuery] int currentPage = 1,
            [FromQuery] int perPage = 10,
            [FromQuery] string? gender = null,
            [FromQuery] int minAge = 0,
            [FromQuery] int maxAge = 0,
            [FromQuery] string? location = null,
            [FromQuery] string? education = null,
            [FromQuery] DateTime? createdFrom = null,
            [FromQuery] DateTime? createdTo = null,
            [FromQuery] DateTime? lastLoginFrom = null,
            [FromQuery] DateTime? lastLoginTo = null,
            [FromQuery] string? sortBy = "createdAt",
            [FromQuery] string? sortOrder = "desc")
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (!int.TryParse(userIdClaim, out int userId))
            {
                return Unauthorized();
            }

            var result = await _candidateService.GetCandidateAsync(
                search ?? string.Empty,
                currentPage,
                perPage,
                userId,
                gender ?? string.Empty,
                minAge,
                maxAge,
                location ?? string.Empty,
                education ?? string.Empty,
                createdFrom,
                createdTo,
                lastLoginFrom,
                lastLoginTo,
                sortBy,
                sortOrder
            );

            return Ok(result);
        }
    }
}