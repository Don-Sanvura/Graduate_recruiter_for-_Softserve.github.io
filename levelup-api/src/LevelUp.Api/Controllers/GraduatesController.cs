using LevelUp.Application.Graduates;
using LevelUp.Domain.Entities;
using Microsoft.AspNetCore.Mvc;

namespace LevelUp.Api.Controllers;

[Route("api/[controller]")]
[ApiController]
public class GraduatesController(IGraduateService graduateService) : ControllerBase
{
    private readonly IGraduateService _graduateService = graduateService;

    [HttpGet]
    public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
        => new OkObjectResult(await _graduateService.GetAllAsync(cancellationToken));

    [HttpGet("{graduateId:guid}")]
    public async Task<IActionResult> GetById(Guid graduateId, CancellationToken cancellationToken)
    {
        var graduate = await _graduateService.GetByIdAsync(graduateId, cancellationToken);
        return graduate is null ? NotFound() : Ok(graduate);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] Graduate graduate, CancellationToken cancellationToken)
    {
        if (!ModelState.IsValid) return ValidationProblem(ModelState);
        var created = await _graduateService.CreateAsync(graduate, cancellationToken);
        return CreatedAtAction(nameof(GetById), new { graduateId = created.GraduateId }, created);
    }

    [HttpPut("{graduateId:guid}")]
    public async Task<IActionResult> Update(Guid graduateId, [FromBody] Graduate graduate, CancellationToken cancellationToken)
    {
        if (!ModelState.IsValid) return ValidationProblem(ModelState);
        var updated = await _graduateService.UpdateAsync(graduateId, graduate, cancellationToken);
        return updated is null ? NotFound() : Ok(updated);
    }

    [HttpDelete("{graduateId:guid}")]
    public async Task<IActionResult> Delete(Guid graduateId, CancellationToken cancellationToken)
    {
        var deleted = await _graduateService.DeleteAsync(graduateId, cancellationToken);
        return deleted ? NoContent() : NotFound();
    }
}
