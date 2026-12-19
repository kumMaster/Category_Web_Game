const main = document.querySelector('main');
const showAllBut = document.getElementById('showAll');
const hideAllBut = document.getElementById('hideAll');
const teamsOutPut = document.getElementById('teams');
const rightBut = document.getElementById('right');
const wrongBut = document.getElementById('wrong');
const curTeamOutput = document.getElementById('curTeam');

let allQuestions =[];
let everyTeam = [];
let catAndQuestions = [];
let curTeamId = 0;
let savedTeams = [];

class QuestionProcess 
{
    constructor (SelectedQuestion)
    {
        this.SelectedQuestion = SelectedQuestion;
        this.TeamOnTurn = everyTeam[curTeamId];
        this.IsQuestionSelected = false;
    }

    Right()
    {
        this.TeamOnTurn.ChangePoints(this.SelectedQuestion.Points);
        NextTeam();
        curQuestionProcess = null;
    }

    Wrong()
    {
        this.TeamOnTurn.ChangePoints(this.SelectedQuestion.MinusPoints);
        NextTeam();
        curQuestionProcess = null;
    }
}

class Team
{

    constructor (Name, Points = 0)
    {
        this.Name = Name;
        this.Points = Points;
        this.Text = this.Name + ": "+ this.Points;
        this.Field = this.CreateTeamField();
    }

    ChangePoints (p)
    {
        this.Points = this.Points + p;
        this.Text = this.Name + ": "+ this.Points;
        this.Field.textContent = this.Text;
    }

    CreateTeamField ()
    {
        let field = document.createElement('div');
        field.id = this.Name;
        field.classList.add('team');
        field.textContent = this.Text;
        teamsOutPut.append(field);
        return field;
    }
}

class Question
{
    constructor (Ident, Hidden, Open, MinusPoints = 0)
    {
        this.Ident = Ident;
        this.Hidden = Hidden;
        this.Points = Hidden;
        this.Open = Open;
        this.Field = this.CreateQuestionField();
        this.MinusPoints = MinusPoints;
    }

    CreateQuestionField()
    {
        let field = document.createElement('button');
        field.classList.add("question");
        field.id = this.Ident;
        field.textContent = this.Hidden;
        main.append(field);
        field.addEventListener("click", () => ShowQuestion(this.Ident));
        return field;
    }
}

class Category
{
    constructor(name, shortName, q1, q2, q3, q4, q5)
    {
        this.Name = name;
        this.ShortName = shortName;
        this.Field = this.CreateCategoryField();
        this.Questions = [
            new Question(shortName+"1" ,q1[1] ,q1[0], q1[2]),
            new Question(shortName+"2" ,q2[1] ,q2[0], q2[2]),
            new Question(shortName+"3" ,q3[1] ,q3[0], q3[2]),
            new Question(shortName+"4" ,q4[1] ,q4[0], q4[2]),
            new Question(shortName+"5" ,q5[1] ,q5[0], q5[2])
        ]
    }

    CreateCategoryField()
    {
        let field = document.createElement('div');
        field.classList.add("category");
        field.textContent = this.Name;
        main.append(field);
        return field;
    }
}

let curQuestionProcess = new QuestionProcess(null);

savedTeams = (JSON.parse(localStorage.getItem("teams")) || []) ;
everyTeam = savedTeams.map(
    team => new Team(team.Name, team.Points)
);

curTeamOutput.textContent = everyTeam[curTeamId].Name;

catAndQuestions = [
    new Category("Allgemeinwissen", "allge", 
        ["Wie viel € bekommt man für 8 Pfandflaschen?", 100],  
        ["Zähle die Tonleiter auf", 200], 
        ["Was ist eine Meile in km?", 300], 
        ["Zähle alle Bundesländer auf!", 400], 
        ["Wie lang ist die chinesische Mauer?", 500]),
    new Category("Neon Crailsheim", "neon", 
        ["Wer war unser Jugendpastor vor Zara?", 100], 
        ["Was ist die Adresse des CZV?", 200], 
        ["Anzahl der Mitglieder im Neon Family Chat?", 300], 
        ["Neon Academy Mitglieder?", 400], 
        ["Wie heißt der Gemeindebus?", 500]),
    new Category("Schulaufgaben", "Schul", 
        ["√64", 100], 
        ["Was ist ein Substantivum?", 200], 
        ["Nenne 2 Wirtschaftssektoren!", 300], 
        ["Fachbegriff für Sammellinse?", 400], 
        ["Was ist die 2. Binomische Formel?", 500]),
    new Category("Challenges", "Chalang", 
        ["15 Automarken in 40sek", 200, -200], 
        ["400 Punkte geschenkt (Gnade)", 400, -400], 
        ["Getränk erkennen", 600, -600], 
        ["30 Bibelbücher in 1 min", 800, -800], 
        ["Beantworte 3 Fangfragen in 1min", 1000, -1000]),
    /*new Category("Gambling", "Gamb", 
        ["", 100], 
        ["", 200], 
        ["", 300], 
        ["", 400], 
        ["", 500])*/
]

for(const c of catAndQuestions)
{
    for(const q of c.Questions)
    {
        allQuestions.push(q);
    }
}

function NextTeam()
{
    if (curTeamId >= (everyTeam.length-1)){curTeamId = 0;}
    else{curTeamId++;}
    curTeamOutput.textContent = everyTeam[curTeamId].Name;
}

function ShowQuestions ()
{
    for(const q of allQuestions)
    {
        q.Field.textContent = q.Open;
    }
}

function ShowQuestion (ident)
{
    for(const q of allQuestions)
    {
        if(q.Ident == ident && (curQuestionProcess == null || !curQuestionProcess.IsQuestionSelected ))
        {
            q.Field.textContent = q.Open;
            curQuestionProcess = new QuestionProcess(q);
            curQuestionProcess.IsQuestionSelected = true;
        }
    }
}

function HideQuestions ()
{
    for(const q of allQuestions)
    {
        q.Field.textContent = q.Hidden;
    }
}

document.documentElement.style.setProperty("--cats", catAndQuestions.length);
wrongBut.addEventListener("click", () => curQuestionProcess?.Wrong());
rightBut.addEventListener("click", () => curQuestionProcess?.Right());
//hideAllBut.addEventListener("click", HideQuestions);
//showAllBut.addEventListener("click", ShowQuestions);