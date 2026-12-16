const main = document.querySelector('main');
const showAllBut = document.getElementById('showAll');
const hideAllBut = document.getElementById('hideAll');
const teamsOutPut = document.getElementById('teams');
let allQuestions =[];
let everyTeam = [];

class Team
{
    constructor (Name)
    {
        this.Name = Name;
        this.Points = 0;
        this.Text = this.Name + ": " + this.Points;
        this.Field = this.CreateTeamField();
    }

    ChangePoints (p)
    {
        this.Points = this.Points + p;
    }

    CreateTeamField ()
    {
        let field = document.createElement('div');
        field.id = this.Name;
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
        this.Open = Open;
        this.Field = this.CreateQuestionField();
    }

    CreateQuestionField()
    {
        let field = document.createElement('button');
        field.classList.add("question");
        field.id = this.Ident;
        field.textContent = this.Hidden;
        main.append(field);
        field.addEventListener("click", () => showQuestion(this.Ident));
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


everyTeam = [
    new Team("67676767"),
    new Team("TestTeam5"),
    new Team("Team2"),
    new Team("Teams test Probie r3")
]

let catAndQuestions = [
    new Category("Allgemeinswisen", "gmnwsn", ["Was ist ein Baum?", 100], ["Wer ist Bob chigerilo?", 200], ["Was ist ein Adjektiv?", 300], ["Wie lange ist die Mauer von China?",400], ["Frage 5", 500]),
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

function showQuestions ()
{
    for(const q of allQuestions)
    {
        q.Field.textContent = q.Open;
    }
}

function showQuestion (ident)
{
    for(const q of allQuestions)
    {
        if(q.Ident == ident)
        {
            q.Field.textContent = q.Open;
        }
    }
}

function hideQuestions ()
{
    for(const q of allQuestions)
    {
        q.Field.textContent = q.Hidden;
    }
}

document.documentElement.style.setProperty("--cats", catAndQuestions.length);
hideAllBut.addEventListener("click", hideQuestions);
showAllBut.addEventListener("click", showQuestions);