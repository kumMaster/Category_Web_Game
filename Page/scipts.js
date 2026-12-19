console.log("JS wurde geladen!");
const continuBut = document.getElementById("next");
const teamsOutPut = document.getElementById('teams');
const newTeamBut = document.getElementById('newTeam');
let everyTeam = [];
let everyFieldTeam = [];

class Team
{
    constructor (Name, Points=0)
    {
        this.Name = Name;
        this.Points = Points;
        this.Text = this.Name + ": "+ this.Points;
    }

    ChangePoints (p)
    {
        this.Points = this.Points + p;
        this.Text = this.Name + ": "+ this.Points;
        this.Field.textContent = this.Text;
    }
}

function NewTeamField ()
{
    let field = document.createElement("input");
    field.type = "text";
    field.classList.add("team");
    field.placeholder = "Teamname";

    teamsOutPut.append(field);
    everyFieldTeam.push(field);
}

function StartGame ()
{
    everyFieldTeam.forEach(field => {
        everyTeam.push(new Team(field.value))
    });

    localStorage.setItem("teams", JSON.stringify(everyTeam));
    window.location.replace("Pages/game.html");
}

continuBut.addEventListener("click", StartGame);
newTeamBut.addEventListener("click", NewTeamField);