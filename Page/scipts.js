const main = document.querySelector('main');
const showAllBut = document.getElementById('showAll');
let allQuestions = [];

class Question
{
    constructor (ident, hidden, open)
    {
        this.Ident = ident;
        this.Hidden = hidden;
        this.Open = open;
        this.Field = this.CreateQuestionField()
    }

    CreateQuestionField()
    {
        let field = document.createElement('div');
        field.classList.add("question")
        field.textContent = this.Hidden;
        main.append(field);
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
            new Question(shortName+"1" ,100 ,q1),
            new Question(shortName+"2" ,200 ,q2),
            new Question(shortName+"3" ,300 ,q3),
            new Question(shortName+"4" ,400 ,q4),
            new Question(shortName+"5" ,500 ,q5)
        ]
    }

    CreateCategoryField()
    {
        let field = document.createElement('div');
        field.classList.add("category")
        field.textContent = this.Name;
        main.append(field);     
        return field;
    }
}


let catAndQuestions = [
    new Category("Allgemeinswisen", "gmnwsn", "Was ist ein Baum?", "Wer ist Jesus?", "Was ist ein Adjektiv?", "Wie lange ist die Mauer von China?", "Frage 5"),
    new Category("Geografie", "geo", "F1", "F2", "F3", "F4", "F5") ,
    new Category("Autoamakren", "car" , "Welche Automarke hat 5 Ringe im Logo", "F2", "F3", "F4", "Welche?")
]

function showQuestions (q)
{

}

showAllBut.addEventListener("click", showQuestions())