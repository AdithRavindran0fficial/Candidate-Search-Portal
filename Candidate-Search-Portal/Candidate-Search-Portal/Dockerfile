FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY ["Candidate-Search-Portal.csproj", "./"]
RUN dotnet restore "Candidate-Search-Portal.csproj"
COPY . .
RUN dotnet publish "Candidate-Search-Portal.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .
ENV ASPNETCORE_HTTP_PORTS=8080
EXPOSE 8080
ENTRYPOINT ["dotnet", "Candidate-Search-Portal.dll"]
