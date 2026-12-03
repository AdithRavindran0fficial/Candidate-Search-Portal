using Candidate_Search_Portal.Common;
using Candidate_Search_Portal.Common.Exceptions;
using Candidate_Search_Portal.DTO.profile;
using Candidate_Search_Portal.Models;
using Candidate_Search_Portal.Repository.ProfileRepo;

namespace Candidate_Search_Portal.Services.ProfileService
{
    public class ProfileService : IProfileService
    {
        private readonly IProfileRepo _profileRepo;

        public ProfileService(IProfileRepo profileRepo)
        {
            _profileRepo = profileRepo;
        }

        public async Task<ApiResponse<object>> CreateProfileAsync(
            int userId,
            CreateProfileRequest request)
        {
            var existingProfile =
                await _profileRepo.GetProfileByUserIdAsync(userId);

            if (existingProfile != null)
                throw new ConflictException("Profile already exists");

            if (request.DOB.Date >= DateTime.UtcNow.Date)
                throw new BadRequestException("Invalid date of birth");

            var candidate = new Candidate
            {
                UserId = userId,
                Name = request.Name,
                Address = request.Address,
                Location = request.Location,
                DOB = request.DOB,
                Gender = request.Gender,
                Education = request.Education,
                CreatedAt = DateTime.UtcNow
            };

            await _profileRepo.CreateProfileAsync(candidate);

            return ApiResponse<object>.SuccessResponse(
                null,
                "Candidate profile created successfully");
        }

        public async Task<ApiResponse<object>> GetProfileAsync(int userId)
        {
            var candidate =
                await _profileRepo.GetProfileByUserIdAsync(userId);

            if (candidate == null)
                throw new NotFoundException("Candidate profile not found");

            return ApiResponse<object>.SuccessResponse(
                new
                {
                    candidate.CandidateId,
                    candidate.Name,
                    candidate.Address,
                    candidate.Location,
                    candidate.DOB,
                    candidate.Gender,
                    candidate.Education,
                    candidate.CreatedAt,
                    candidate.LastLogin
                },
                "Profile retrieved successfully");
        }
    }
}
