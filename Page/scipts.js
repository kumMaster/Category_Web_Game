console.log("JS wurde geladen!");
const continuBut = document.getElementById("next");
const teamsOutPut = document.getElementById('teams');
const newTeamBut = document.getElementById('newTeam');
let everyTeam = [];

class Team
{
    constructor (Name, Points=0)
    {
        this.Name = Name;
        this.Points = Points;
        this.Text = this.Name + ": "+ this.Points;
        //this.Field = this.CreateTeamField();
    }

    ChangePoints (p)
    {
        this.Points = this.Points + p;
        this.Text = this.Name + ": "+ this.Points;
        this.Field.textContent = this.Text;
    }
    
    /*
    CreateTeamField ()
    {
        let field = document.createElement('div');
        field.id = this.Name;
        field.classList.add('team');
        field.textContent = this.Text;
        teamsOutPut.append(field);
        return field;
    }
    */
}

everyTeam = [
    new Team("Team1"),
    new Team("4tesTeam"),
    new Team("DasIstTeam2"),
    new Team("Team3")
]

function NewTeamField ()
{
    let field = document.createElement("input");
    field.type = "text";
    field.classList.add("team");
    field.placeholder = "Teamname"
    teamsOutPut.append(field)
}

function StartGame ()
{
    localStorage.setItem("teams", JSON.stringify(everyTeam));
    window.location.replace("Pages/game.html");
}

continuBut.addEventListener("click", StartGame);
newTeamBut.addEventListener("click", NewTeamField);