using System.ComponentModel.DataAnnotations;

namespace Candidate_Search_Portal.DTO.profile
{
  
         public class CreateProfileRequest
         {
            [Required]
            public string Name { get; set; } = string.Empty;

            [Required]
            public string Address { get; set; } = string.Empty;

            [Required]
            public string Location { get; set; } = string.Empty;

            [Required]
            public DateTime DOB { get; set; }

            [Required]
            public string Gender { get; set; } = string.Empty;

            [Required]
            public string Education { get; set; } = string.Empty;
        }
    }

