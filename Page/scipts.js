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
    constructor (Name)
    {
        this.Name = Name;
        this.Points = 0;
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
    constructor (Ident, Hidden, Open)
    {
        this.Ident = Ident;
        this.Hidden = Hidden;
        this.Points = Hidden;
        this.Open = Open;
        this.Field = this.CreateQuestionField();
        this.MinusPoints = 0;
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
            new Question(shortName+"1" ,q1[1] ,q1[0]),
            new Question(shortName+"2" ,q2[1] ,q2[0]),
            new Question(shortName+"3" ,q3[1] ,q3[0]),
            new Question(shortName+"4" ,q4[1] ,q4[0]),
            new Question(shortName+"5" ,q5[1] ,q5[0])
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

everyTeam = [
    new Team("Team1"),
    new Team("DieGewinner"),
    new Team("TestTeasm ist das"),
    new Team("Teams test Probie r3")
]
curTeamOutput.textContent = everyTeam[curTeamId].Name;

catAndQuestions = [
    new Category("Allgemeinswisen", "gmnwsn", ["Was ist ein Baum?", 100], ["Wer ist Bob chigerilo?", 200], ["Was ist ein Adjektiv?", 300], ["Wie lange ist die Mauer von China?",400], ["Frage 5", 500]),
    new Category("Allgemeinswisen", "asf", ["Was ist ein Baum?", 100], ["Wer ist Bob chigerilo?", 200], ["Was ist ein Adjektiv?", 300], ["Wie lange ist die Mauer von China?",400], ["Frage 5", 500]),
    new Category("Allgemeinswisen", "all", ["Was ist ein Baum?", 100], ["Wer ist Bob chigerilo?", 200], ["Was ist ein Adjektiv?", 300], ["Wie lange ist die Mauer von China?",400], ["Frage 5", 500]),
    new Category("Allgemeinswisen", "gemein", ["Was ist ein Baum?", 100], ["Wer ist Bob chigerilo?", 200], ["Was ist ein Adjektiv?", 300], ["Wie lange ist die Mauer von China?",400], ["Frage 5", 500]),
    new Category("Allgemeinswisen", "sdfg", ["Was ist ein Baum?", 100], ["Wer ist Bob chigerilo?", 200], ["Was ist ein Adjektiv?", 300], ["Wie lange ist die Mauer von China?",400], ["Frage 5", 500]),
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