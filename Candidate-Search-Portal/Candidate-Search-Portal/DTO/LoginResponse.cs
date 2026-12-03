namespace Candidate_Search_Portal.DTO
{
    public class LoginResponse
    {
        public int UserId { get; set; }
        public string Email { get; set; }
        public string Token { get; set; }
        public DateTime TokenExpires { get; set; }
    }
}
