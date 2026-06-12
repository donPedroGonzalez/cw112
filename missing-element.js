var firstPart, secondPart, missingElement;
window.onload = onPageLoad();

function onPageLoad()
{   
    document.getElementById("button").disabled = true;
    var reloadButton = document.getElementById("reloadPage");
    reloadButton.addEventListener("click", clearForm);

    var exerciceBody = document.getElementById("exercice-wrapper");
    firstPart = [ "Gallicismes pronominaux avec EN et Y", "Si tu as échoué, ne", "Pour être justes,", "Quelle surprise, je", "Par sa prestance, ce général", "Pour réussir son entreprise, elle", "Tout le monde l'a remarqué, elle", "C'est la nouvelle règle, tu", "Ah, maintenant", "Après tes explications, je commence à", "Pour que ça marche, chacun", "Franchement,", "L'accident était grave, mais il", "Avec toutes ces règles compliquées, nous" ];
    secondPart = [ "Complétez avec la bonne tournure figée.", "qu'à toi-même.", "aux faits, rien de plus.", "toujours pas !", "à tout le monde.", "pendant des années.", "depuis longtemps.", "avec le temps.", ", je comprends ton idée !", "dans ce dossier.", "pour le bien commun.", "de toutes ces excuses.", "sans aucune blessure.", "complètement." ];
    missingElement = [ "Gallicismes", "t'en prends", "tenons-nous-en", "n'en reviens", "en impose", "en a bavé", "en pince pour lui", "t'y feras", "j'y suis", "y voir clair", "y met du sien", "j'en ai assez", "s'en est tiré", "y perdons notre latin" ];
    hints = [ "nan", "wyładować się na kimś, obwiniać kogoś – tryb rozkaz., 2. os. l.poj.", "poprzestać na czymś, trzymać się – tryb rozkaz., 1. os. l.mn. (styl staranny)", "nie móc wyjść ze zdumienia – 1. os. l.poj.", "budzić respekt/szacunek – 3. os. l.poj. (styl staranny)", "męczyć się, mieć ciężko (pot.) – 3. os. l.poj. (passé composé)", "durzyć się, podkochiwać się w kimś (pot.) – 3. os. l.poj.", "przyzwyczaić się – 2. os. l.poj. (futur simple)", "rozumieć, załapać – 1. os. l.poj.", "rozumieć sytuację, przejrzeć – bezokolicznik (po à)", "dołożyć starań, iść na ustępstwa – 3. os. l.poj. (chacun)", "mieć dość – 1. os. l.poj.", "wyjść z czegoś cało, dać sobie radę – 3. os. l.poj. (passé composé)", "nie móc się połapać (styl staranny) – 1. os. l.mn." ];

    var myForm = document.createElement("form");
    myForm.setAttribute("id", "myExercice"); 
    document.getElementById("premiere-consigne").innerText = firstPart[0];
    document.getElementById("deuxieme-consigne").innerText = secondPart[0];
    document.getElementById("footer-cat-info").innerText = missingElement[0];
    
    var newItemLabel1,newItemLabel2, newItemInput;

    for(var i = 1; i < firstPart.length; i++)
    {
        newItemLabel1 = document.createElement("label");
        newItemLabel1.setAttribute("for", "item"+i);
        newItemLabel1.innerText = firstPart[i] + " ";
        newItemLabel2 = document.createElement("label");
        newItemLabel2.setAttribute("for", "item"+i);        
        //newItemLabel2.innerText = " " + secondPart[i] + " (" + hints[i] + ")";          
        newItemLabel2.innerText = "  " + secondPart[i] + "  ";
        newHintSubItem = document.createElement("span")
        newHintSubItem.innerText =  "(" + hints[i] + ")";
        newHintSubItem.setAttribute("style", "font-style: italic; font-size:12pt;")
        newItemInput = document.createElement("input");
        newItemInput.setAttribute("type", "text");        
        newItemInput.setAttribute("name", "item"+i);
        newItemInput.setAttribute("id", "item"+i);
        newItemInput.setAttribute("style", "min-width: 300px; font-family:'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; font-size:16pt;");
        var paragraph = document.createElement("p");
        paragraph.appendChild(newItemLabel1);
        paragraph.appendChild(newItemInput);
        paragraph.appendChild(newItemLabel2);
        paragraph.appendChild(newHintSubItem);
        paragraph.setAttribute("id", "par" + i);
        myForm.appendChild(paragraph);
    }
    exerciceBody.appendChild(myForm);

    // VIRTUAL KEYBOARD

    // Creating the virtual keyboard

    var inputs = document.getElementById("myExercice").getElementsByTagName("input");
    var keyb = document.getElementById("keyboard");    
    var keybKeys = keyb.getElementsByTagName("input");
    var exTitleWindow = document.getElementById("main-window-title");
    var keybReset = document.getElementById("reset-keyboard");
    var keybActivate = document.getElementById("activate-keyboard");
    keybReset.addEventListener("click", keyboardDeactivation);  
    keybActivate.addEventListener("click", keyboardReactivation);  

    for(var k=0; k < inputs.length; k++)
    {
        //var activateInput = keyboardActivation.bind(inputs[k]);
        // inputs[k].addEventListener("onclick", activateInput());
        inputs[k].addEventListener("click", keyboardActivation);
    }
    function keyboardActivation(e)
    {                
        var self = this;
        var lastLabelElement = this.parentNode.lastChild;
        /*keyb.style.display = "block";*/
        keyb.setAttribute("class", "");
        // keybReset.setAttribute("class", "");
        keybReset.disabled = false;
        // keyb.style.top = Number(e.clientY + -105) + "px";
        keyb.style.top = Number(lastLabelElement.getBoundingClientRect().top) + "px";
        // keyb.style.left = Number(e.clientX + 275) + "px";
        keyb.style.left = Number(lastLabelElement.getBoundingClientRect().right + 15) + "px";
        // keybReset.style.display = "grid";
        keybReset.addEventListener("click", keyboardDeactivation);  
        for(var m = 0; m < keybKeys.length; m++)
        {
            keybKeys[m].addEventListener("onclick", virtualKeyboard(m));
            function virtualKeyboard(m)
            {   
                keybKeys[m].onclick = function()
                {
                    self.value += this.value;
                }                    
            }  
        }
    }
    function keyboardDeactivation()
    {

        keyb.setAttribute("class", "hidden");
        // keybReset.setAttribute("class", "hidden");
        keybReset.disabled = true;
        // keybActivate.setAttribute("class", "grid");
        keybActivate.disabled = false;
        for(var k=0; k < inputs.length; k++)
        {
            inputs[k].removeEventListener("click", keyboardActivation);
        }            
    }  
    function keyboardReactivation()
    {
        for(var k=0; k < inputs.length; k++)
        {
            inputs[k].addEventListener("click", keyboardActivation);
            // keybActivate.setAttribute("class", "hidden");
            keybActivate.disabled = true;
            keybReset.disabled = false;
        }
    }  
        // CHECKING ANSWERS

    var answer, itemName, itemToCheck, formToCheck, myparagraph, resultWrapper;
    var correctNumber = 0;

    document.getElementById("button").onclick = function()
    {
        correctNumber = 0;
        for(var i = 1; i < firstPart.length; i++)
        {
            keyboardDeactivation();
            answer = missingElement[i];
            itemName = "item" + i;
            formToCheck = document.getElementById("myExercice");
            itemToCheck = formToCheck.elements[itemName].value;
            // removing old result content if present in case of second, third etc. check button click.
            var spans = document.getElementById("par"+i).getElementsByClassName("check-answer");
            for (var m = 0; m < spans.length; m++)
            {
                spans[m].parentNode.removeChild(spans[m]);            
            }
            if (itemToCheck !== missingElement[i])
            {            
                myparagraph = document.createElement("span");
                myparagraph.setAttribute("id", "answer"+i);
                myparagraph.setAttribute("style", "color:red;");
                myparagraph.setAttribute("class", "check-answer");
                myparagraph.innerText = " - La réponse correcte : " + missingElement[i];
                
                document.getElementById("par"+i).appendChild(myparagraph);
            }else
            {
                myparagraph = document.createElement("span");
                myparagraph.setAttribute("id", "answer"+i);
                myparagraph.setAttribute("style", "color:green;");
                myparagraph.setAttribute("class", "check-answer");
                myparagraph.innerText = " - C'est correct, félicitations !";
                document.getElementById("par"+i).appendChild(myparagraph);
                correctNumber++;
            }
            resultWrapper = document.getElementById("result-wrapper");
            resultWrapper.innerText = "Ton résultat : " + correctNumber + " / " + Number(firstPart.length-1);
            resultWrapper.setAttribute("style", "font-size: larger; color: dark-blue; text-shadow: 0px 0px 3px white;" )
        }
    }  
    // clear Button
    function clearForm()
    {
        keyboardReactivation();
        for(var i = 1; i < firstPart.length; i++)
        {
            formToClear = document.getElementById("myExercice");
            formToClear.reset();
            // removing old result content if present in case of second, third etc. check button click.
            var spans = document.getElementById("par"+i).getElementsByClassName("check-answer");
            for (var m = 0; m < spans.length; m++)
            {
                spans[m].parentNode.removeChild(spans[m]);            
            }
            document.getElementById("result-wrapper").innerText = "";
        }
        
    }
}

var inputToFill;
var filledIn;

// VERIRFICATION BUTTON ACTIVATION

window.onkeydown = function()
{
    for(var i = 1; i < firstPart.length; i++)
    {
        filledIn = true;
        itemName = "item" + i;
        formToCheck = document.getElementById("myExercice");
        itemToCheck = formToCheck.elements[itemName].value;
        if (!itemToCheck)
        {
            filledIn = false;
            break;
        }
    }
    if (filledIn === true)
    {
        document.getElementById("button").disabled = false;
    }
}


function clearForm()
{
    for(var i = 1; i < questions.length; i++)
    {
        formToClear = document.getElementById("myExercice");
        formToClear.reset();
        // removing old result content if present in case of second, third etc. check button click.
        var spans = document.getElementById("par"+i).getElementsByTagName("span");
        for (var m = 0; m < spans.length; m++)
        {
            spans[m].parentNode.removeChild(spans[m]);            
        }
        document.getElementById("result-wrapper").innerText = "";
    }
    
}