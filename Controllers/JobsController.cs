using Microsoft.AspNetCore.Mvc;

namespace JobReferral.Controllers;

public class JobsController : Controller
{
    public IActionResult List()
    {
        return View();
    }

    public IActionResult Details(int id)
    {
        return View();
    }
}
