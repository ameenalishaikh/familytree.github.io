/* Place your JavaScript in this file */
function init() {

    // Since 2.2 you can also author concise templates with method chaining instead of GraphObject.make
    // For details, see https://gojs.net/latest/intro/buildingObjects.html
    const $ = go.GraphObject.make;  // for conciseness in defining templates

    myDiagram =
    new go.Diagram("myDiagramDiv",  // must be the ID or reference to div
        {
        "toolManager.hoverDelay": 100,  // 100 milliseconds instead of the default 850
        allowCopy: false,
        layout:  // create a TreeLayout for the family tree
            $(go.TreeLayout,
            { angle: 90, nodeSpacing: 10, layerSpacing: 40, layerStyle: go.TreeLayout.LayerUniform })
        });

    var bluegrad = '#90CAF9';
    var pinkgrad = '#F48FB1';

    // Set up a Part as a legend, and place it directly on the diagram
    myDiagram.add(
    $(go.Part, "Table",
        { position: new go.Point(10, 10), selectable: false },
        $(go.TextBlock, "Key",
        { row: 0, font: "700 14px Droid Serif, sans-serif" }),  // end row 0
        $(go.Panel, "Horizontal",
        { row: 1, alignment: go.Spot.Left },
        $(go.Shape, "Rectangle",
            { desiredSize: new go.Size(30, 30), fill: bluegrad, margin: 5 }),
        $(go.TextBlock, "Males",
            { font: "700 13px Droid Serif, sans-serif" })
        ),  // end row 1
        $(go.Panel, "Horizontal",
        { row: 2, alignment: go.Spot.Left },
        $(go.Shape, "Rectangle",
            { desiredSize: new go.Size(30, 30), fill: pinkgrad, margin: 5 }),
        $(go.TextBlock, "Females",
            { font: "700 13px Droid Serif, sans-serif" })
        )  // end row 2
    ));

    // get tooltip text from the object's data
    function tooltipTextConverter(person) {
    var str = "";
    if (person.birthYear !== undefined) str += "Born: " + person.birthYear;
    //str += "Born: " + person.birthYear;
    if (person.deathYear !== undefined) str += "\nDied: " + person.deathYear;
    if (person.reign !== undefined) str += "\nReign: " + person.reign;
    return str;
    }

    // define tooltips for nodes
    var tooltiptemplate =
    $("ToolTip",
        { "Border.fill": "whitesmoke", "Border.stroke": "black" },
        $(go.TextBlock,
        {
            font: "bold 8pt Helvetica, bold Arial, sans-serif",
            wrap: go.TextBlock.WrapFit,
            margin: 5
        },
        new go.Binding("text", "", tooltipTextConverter))
    );

    // define Converters to be used for Bindings
    function genderBrushConverter(gender) {
    if (gender === "M") return bluegrad;
    if (gender === "F") return pinkgrad;
    return "orange";
    }

    // replace the default Node template in the nodeTemplateMap
    myDiagram.nodeTemplate =
    $(go.Node, "Auto",
        { deletable: false, toolTip: tooltiptemplate },
        new go.Binding("text", "name"),
        $(go.Shape, "Rectangle",
        {
            fill: "lightgray",
            stroke: null, strokeWidth: 0,
            stretch: go.GraphObject.Fill,
            alignment: go.Spot.Center
        },
        new go.Binding("fill", "gender", genderBrushConverter)),
        $(go.TextBlock,
        {
            font: "700 12px Droid Serif, sans-serif",
            textAlign: "center",
            margin: 10, maxSize: new go.Size(80, NaN)
        },
        new go.Binding("text", "name"))
    );

    // define the Link template
    myDiagram.linkTemplate =
    $(go.Link,  // the whole link panel
        { routing: go.Link.Orthogonal, corner: 5, selectable: false },
        $(go.Shape, { strokeWidth: 3, stroke: '#424242' }));  // the gray link shape

    // here's the family data
    var nodeDataArray = [
    { key: 0, name: "Ibrahim Shaikh", gender: "M" },
    { key: 1, parent: 0, name: "Hassan Sab", gender: "M" },
    { key: 2, parent: 0, name: "Nanhe Bhati Sab", gender: "M" },
    { key: 3, parent: 0, name: "Hasham Sab", gender: "M" },
    { key: 4, parent: 0, name: "Ismail Sab (Chabu Sab)", gender: "M" },
    { key: 5, parent: 0, name: "Yakoob Sab", gender: "M" },
    { key: 6, parent: 1, name: "Mahmud Sab", gender: "M" },
    { key: 7, parent: 1, name: "Abdul Rehman", gender: "M" },
    { key: 8, parent: 1, name: "Abdul Wahab", gender: "M" },
    { key: 9, parent: 1, name: "Zainoddin", gender: "M" },
    { key: 10, parent: 1, name: "Maimuna", gender: "F" },
    { key: 11, parent: 1, name: "Choori", gender: "F" },
    { key: 12, parent: 2, name: "Yusuf", gender: "M" },
    { key: 13, parent: 2, name: "Abbas", gender: "M" },
    { key: 14, parent: 3, name: "Mohammad Sab", gender: "M" },
    { key: 15, parent: 3, name: "Dawood Sab", gender: "M" },
    { key: 16, parent: 3, name: "Khadir Sab", gender: "M" },
    { key: 17, parent: 4, name: "Usman Sab", gender: "M" },
    { key: 18, parent: 4, name: "Ibrahim Sab (Hanehalli)", gender: "M" },
    { key: 19, parent: 4, name: "Musa Sab", gender: "M" },
    { key: 20, parent: 4, name: "Adam Sab", gender: "M" },
    { key: 21, parent: 4, name: "Haroon Sab", gender: "M" },
    { key: 22, parent: 4, name: "Umar Sab", gender: "M" },
    { key: 23, parent: 4, name: "Mohammad Suleman", gender: "M" },
    { key: 24, parent: 4, name: "Halima", gender: "F" },
    { key: 25, parent: 4, name: "Banubi", gender: "F" },
    { key: 26, parent: 4, name: "Salma", gender: "F" },
    { key: 27, parent: 5, name: "Fakeer Sab", gender: "M" },
    { key: 28, parent: 5, name: "Abdul Mutalib", gender: "M" },
    { key: 29, parent: 5, name: "Hawabi", gender: "F" },
    { key: 30, parent: 17, name: "Ameeruddin", gender: "M" },
    { key: 31, parent: 17, name: "Zubeida", gender: "F" },
    { key: 32, parent: 18, name: "Abdul Sattar", gender: "M" },
    { key: 33, parent: 18, name: "Abdul Lateef", gender: "M" },
    { key: 34, parent: 18, name: "Ismail (Babu)", gender: "M" },
    { key: 137, parent: 34, name: "Needs update", gender: "M" },
    { key: 138, parent: 34, name: "Rafiq", gender: "M" },
    { key: 139, parent: 34, name: "Needs update", gender: "M" },
    { key: 140, parent: 34, name: "Needs update", gender: "M" },
    { key: 35, parent: 18, name: "Abdul Hamid", gender: "M" },
    { key: 36, parent: 18, name: "Munnavar", gender: "M" },
    { key: 37, parent: 18, name: "Rahimoddin", gender: "M" },
    { key: 38, parent: 18, name: "Bibi", gender: "F" },
    { key: 39, parent: 18, name: "Zaibun", gender: "F" },
    { key: 40, parent: 18, name: "Zareena", gender: "F" },
    { key: 41, parent: 18, name: "Ashabi", gender: "F" },
    { key: 42, parent: 19, name: "Ismail (Dandeli - Plywood)", gender: "M" },
    { key: 43, parent: 19, name: "Fatima", gender: "F" },
    { key: 44, parent: 19, name: "Bibi", gender: "F" },
    { key: 45, parent: 19, name: "Sakina", gender: "F" },
    { key: 46, parent: 20, name: "Mohammad Jaffer", gender: "M" },
    { key: 47, parent: 20, name: "Abdulla (Butul)", gender: "M" },
    { key: 48, parent: 21, name: "Mohsin (Mumbai)", gender: "M" },
    { key: 49, parent: 21, name: "Abdul Hai (Babajan) (Mumbai)", gender: "M" },
    { key: 50, parent: 23, name: "Abdul Rahim", gender: "M" },
    { key: 51, parent: 23, name: "Mohammad Akbar", gender: "M" },
    { key: 52, parent: 23, name: "Abdul Munaf", gender: "M" },
    { key: 53, parent: 24, name: "Abutahir", gender: "M" },
    { key: 54, parent: 24, name: "Abdul Karim", gender: "M" },
    { key: 55, parent: 24, name: "Ali Sab", gender: "M" },
    { key: 56, parent: 24, name: "Jaffer Sab", gender: "M" },
    { key: 57, parent: 24, name: "Zainoddin (Babuna)", gender: "M" },
    { key: 58, parent: 24, name: "Jameela (Sadashivgad)", gender: "F" },
    { key: 59, parent: 24, name: "Nanhi Ma (Ankola)", gender: "F" },
    { key: 60, parent: 25, name: "Budan Sab", gender: "M" },
    { key: 61, parent: 25, name: "Usman Sab", gender: "M" },
    { key: 62, parent: 25, name: "Adam Sab", gender: "M" },
    { key: 63, parent: 25, name: "Hussain Sab", gender: "M" },
    { key: 64, parent: 46, name: "Fatima (Shaheen)", gender: "F" },
    { key: 65, parent: 46, name: "Parveen", gender: "F" },
    { key: 66, parent: 46, name: "Asif", gender: "M" },
    { key: 67, parent: 46, name: "Adam (Anis)", gender: "M" },
    { key: 68, parent: 47, name: "Shagufta", gender: "F" },
    { key: 69, parent: 47, name: "Shahista", gender: "F" },
    { key: 70, parent: 47, name: "Reshma", gender: "F" },
    { key: 71, parent: 47, name: "Ameen", gender: "M" },
    { key: 72, parent: 50, name: "Gulzar", gender: "M" },
    { key: 73, parent: 50, name: "Mohammad Suleman (Dildar)", gender: "M" },
    { key: 74, parent: 50, name: "Naushad", gender: "M" },
    { key: 75, parent: 50, name: "Tanveer (Tanu)", gender: "M" },
    { key: 76, parent: 50, name: "Siraj", gender: "M" },
    { key: 77, parent: 50, name: "Dilshad", gender: "F" },
    { key: 78, parent: 51, name: "Hina Kausar", gender: "F" },
    { key: 79, parent: 51, name: "Irshad", gender: "M" },
    { key: 80, parent: 51, name: "Ashpan", gender: "M" },
    { key: 81, parent: 51, name: "Samad", gender: "M" },
    { key: 82, parent: 52, name: "Mainoddin (Mainu)", gender: "M" },
    { key: 83, parent: 52, name: "Bilal", gender: "M" },
    { key: 84, parent: 52, name: "Sharpoddin", gender: "M" },
    { key: 85, parent: 52, name: "Mohammad Suleman", gender: "M" },
    { key: 86, parent: 35, name: "Meenaz", gender: "F" },
    { key: 87, parent: 35, name: "Needs update", gender: "F" },
    { key: 88, parent: 35, name: "Noor", gender: "M" },
    { key: 89, parent: 35, name: "Iqbal", gender: "M" },
    { key: 90, parent: 37, name: "Mohammad", gender: "M" },
    { key: 91, parent: 37, name: "Needs update", gender: "F" },
    { key: 92, parent: 37, name: "Needs update", gender: "F" },
    { key: 93, parent: 37, name: "Needs update", gender: "F" },
    { key: 94, parent: 33, name: "Needs update", gender: "F" },
    { key: 95, parent: 33, name: "Needs update", gender: "F" },
    { key: 96, parent: 33, name: "Najma", gender: "F" },
    { key: 97, parent: 33, name: "Needs update", gender: "M" },
    { key: 98, parent: 33, name: "Needs update", gender: "M" },
    { key: 99, parent: 17, name: "Betiya", gender: "F" },
    { key: 100, parent: 14, name: "Mohiddin Sab", gender: "M" },
    { key: 101, parent: 14, name: "Abdul Sattar", gender: "M" },
    { key: 102, parent: 14, name: "Jamal Sab", gender: "M" },
    { key: 103, parent: 14, name: "Mohammad Hasham (Babu, Mumbai)", gender: "M" },
    { key: 104, parent: 14, name: "Khairun Bi", gender: "F" },
    { key: 105, parent: 14, name: "Aisha Bi", gender: "F" },
    { key: 106, parent: 14, name: "Hajira", gender: "F" },
    { key: 107, parent: 14, name: "Hafiza", gender: "F" },
    { key: 108, parent: 14, name: "Shamshuna", gender: "F" },
    { key: 109, parent: 100, name: "Rihana", gender: "F" },
    { key: 110, parent: 100, name: "Meher", gender: "F" },
    { key: 111, parent: 100, name: "Noorjahan", gender: "F" },
    { key: 112, parent: 100, name: "Mohammad Sab (Basha)", gender: "M" },
    { key: 113, parent: 100, name: "Saira", gender: "F" },
    { key: 114, parent: 100, name: "Rehmath", gender: "F" },
    { key: 115, parent: 100, name: "Farida", gender: "F" },
    { key: 116, parent: 100, name: "Akhil", gender: "M" },
    { key: 117, parent: 103, name: "Arif", gender: "M" },
    { key: 118, parent: 103, name: "Asif", gender: "M" },
    { key: 119, parent: 103, name: "Aneesa", gender: "F" },
    { key: 120, parent: 103, name: "Ateeq", gender: "M" },
    { key: 121, parent: 107, name: "Hafifa", gender: "F" },
    { key: 122, parent: 107, name: "Rameeza", gender: "F" },
    { key: 123, parent: 107, name: "Mumtaz", gender: "F" },
    { key: 124, parent: 107, name: "Abdul Khader", gender: "M" },
    { key: 125, parent: 107, name: "Nazeer", gender: "M" },
    { key: 126, parent: 107, name: "Shukur", gender: "M" },
    { key: 127, parent: 107, name: "Shamim", gender: "F" },
    { key: 128, parent: 107, name: "Imtiyaz", gender: "M" },
    { key: 129, parent: 106, name: "Halima", gender: "F" },
    { key: 130, parent: 106, name: "Fareed (Dulha)", gender: "M" },
    { key: 131, parent: 106, name: "Rafiq", gender: "M" },
    { key: 132, parent: 106, name: "Abdul Khader (Papa)", gender: "M" },
    { key: 133, parent: 42, name: "Tanveer", gender: "F" },
    { key: 134, parent: 42, name: "Sadiq (Musa)", gender: "M" },
    { key: 135, parent: 42, name: "Reshma", gender: "F" },
    { key: 136, parent: 42, name: "Shakeela", gender: "F" }
    ];

    // create the model for the family tree
    myDiagram.model = new go.TreeModel(nodeDataArray);

    document.getElementById('zoomToFit').addEventListener('click', () => myDiagram.commandHandler.zoomToFit());

    document.getElementById('centerRoot').addEventListener('click', () => {
    myDiagram.scale = 1;
    myDiagram.scrollToRect(myDiagram.findNodeForKey(0).actualBounds);
    });

}
window.addEventListener('DOMContentLoaded', init);
