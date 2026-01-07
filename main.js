// ===== DATA OBJECT =====
const pages = {
    home: {
        title: "Professional JavaScript Learning Services",
        content: "Welcome to Saara muhamed mohamed JavaScript learning website. Here, you can find comprehensive lessons on Objects, DOM Manipulation, and Event Handling. Each section features 20 interactive examples to help you learn quickly and effectively."
    },
    about: {
        title: "About Us",
        content: ""
    },
    contact: {
        title: "Contact Us",
        content: "Email:sarah@gmail.com | 616658506"
    },
    services: {
        title: "Our Professional Services",
        content: ""
    }
};

// ===== THEME COLORS =====
const PRIMARY_COLOR = "#1a237e"; // Dark Blue (Indigo)
const SECONDARY_COLOR = "#e8eaf6"; // Light Slate Blue
const TEXT_COLOR = "#000000"; // Black Only

// ===== BODY STYLE =====
document.body.style.margin = "0";
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.backgroundColor = "#fffafc"; // Snow/White-ish

document.body.style.display = "flex";
document.body.style.flexDirection = "column";
document.body.style.minHeight = "100vh";

// ===== INJECT GLOBAL STYLES (Keyframes & Utilities) =====
const styleTag = document.createElement("style");
styleTag.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .service-card {
    transition: transform 0.3s, box-shadow 0.3s;
  }
  .service-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(26, 35, 126, 0.2) !important;
  }
`;
document.head.appendChild(styleTag);

// ===== HEADER =====
const header = document.createElement("header");
header.textContent = "saara javascript Website";
header.style.cssText =
    `background:${PRIMARY_COLOR};color:white;padding:15px;font-size:22px;text-align:center;box-shadow:0 2px 5px rgba(0,0,0,0.1);`;
document.body.appendChild(header);

// ===== NAVIGATION BAR =====
const navBar = document.createElement("nav");
navBar.style.cssText =
    `background:${TEXT_COLOR};display:flex;justify-content:center;gap:0;`;
document.body.appendChild(navBar);

// ===== CONTAINER =====
const container = document.createElement("div");
container.style.cssText = "display:flex;flex:1;";
document.body.appendChild(container);

// ===== SIDEBAR MENU (HIDDEN BY DEFAULT) =====
const nav = document.createElement("nav");
nav.style.cssText =
    `width:220px;background:${SECONDARY_COLOR};color:${TEXT_COLOR};padding:20px;display:none;position:fixed;height:100%;top:0;left:0;z-index:1001;box-shadow:2px 0 5px rgba(0,0,0,0.1);`;
document.body.appendChild(nav);

const menuTitle = document.createElement("h2");
menuTitle.textContent = "MENU";
menuTitle.style.textAlign = "center";
menuTitle.style.color = TEXT_COLOR;
nav.appendChild(menuTitle);

// ===== MAIN CONTENT =====
const main = document.createElement("main");
main.style.cssText = "flex:1;padding:30px;max-width:1200px;margin:0 auto;width:100%;";
container.appendChild(main);

const h2 = document.createElement("h2");
h2.style.color = PRIMARY_COLOR;
h2.style.textAlign = "center"; // Center all main page titles
h2.style.fontSize = "32px";
h2.style.marginBottom = "20px";
const p = document.createElement("p");
p.style.fontSize = "18px";
p.style.color = "#333";
main.append(h2, p);

// ===== CHAPTER CONTENT CONTAINER =====
const chapterContainer = document.createElement("div");
chapterContainer.id = "chapterContent";
chapterContainer.style.marginTop = "20px";
main.appendChild(chapterContainer);

// ===== PAGE FUNCTION =====
function loadPage(page) {
    try {
        h2.textContent = pages[page].title;
        p.textContent = "";
        chapterContainer.innerHTML = "";

        // Clear main siblings except the persistent elements
        while (main.children.length > 3) {
            main.removeChild(main.lastChild);
        }

        if (page === "home") {
            p.textContent = pages[page].content;
            p.style.cssText = `text-align:center; margin-top:30px; font-size:20px; max-width:800px; margin:30px auto; line-height:1.8; animation: fadeIn 1s ease-in-out;`;

            const exploreBtn = document.createElement("button");
            exploreBtn.textContent = "Explore Our Services →";
            exploreBtn.style.cssText = `display:block; margin:20px auto; padding:12px 30px; background:${PRIMARY_COLOR}; color:white; border:none; border-radius:5px; cursor:pointer; font-weight:bold; font-size:16px; transition:0.3s; animation: fadeIn 1.5s ease-in-out;`;
            exploreBtn.onmouseover = () => exploreBtn.style.transform = "scale(1.05)";
            exploreBtn.onmouseout = () => exploreBtn.style.transform = "scale(1)";
            exploreBtn.onclick = () => loadPage('services');
            main.appendChild(exploreBtn);
        }
        else if (page === "services") {
            main.appendChild(createServicesGrid(false));
        } else if (page === "about") {
            // ===== CUSTOM STUDENT ABOUT SECTION =====
            h2.textContent = "Student Information";

            const aboutSection = document.createElement("div");
            aboutSection.id = "about";
            aboutSection.style.cssText =
                `background:white;border-radius:15px;box-shadow:0 4px 20px rgba(0,0,0,0.1);padding:30px;max-width:500px;margin:20px auto;text-align:center;border-top:5px solid ${PRIMARY_COLOR};`;

            // Profile Image
            const profileImg = document.createElement("img");
            profileImg.src = "abdi.jpg";
            profileImg.alt = "Profile Photo";
            profileImg.style.cssText =
                `width:180px;height:180px;border-radius:50%;object-fit:cover;border:6px solid ${SECONDARY_COLOR};margin-bottom:20px;display:block;margin-left:auto;margin-right:auto;`;
            profileImg.onerror = function () {
                this.src = "WhatsApp Image 2025-12-31 at 00.54.08_83abd1bb.jpg";
            };

            aboutSection.appendChild(profileImg);

            // Info Card
            const card = document.createElement("div");
            card.className = "card";
            card.style.textAlign = "left";
            card.style.lineHeight = "1.8";
            card.style.padding = "0 10px";

            const details = [
                { label: "Name", value: "Saara mohamuud Mohamed" },
                { label: "ID", value: "C5240043" },
                { label: "Subject", value: "JavaScript Code" },
                { label: "Teacher", value: "Jamilla Hassan Mohamett" },
                { label: "Skills", value: "Designer" },
                { label: "Phone", value: "616658506" },
                { label: "Email", value: "sarahmuhumed8@gmail.com" },
                { label: "Uni", value: "JUST" },
                { label: "Class", value: "CM241" }
            ];

            details.forEach(item => {
                const p = document.createElement("p");
                p.style.margin = "8px 0";
                p.style.borderBottom = "1px solid #eee";
                p.style.paddingBottom = "5px";
                p.innerHTML =
                    `<strong style="color:${PRIMARY_COLOR};display:inline-block;width:90px;">${item.label}:</strong> <span style="color:#333;">${item.value}</span>`;
                card.appendChild(p);
            });

            aboutSection.appendChild(card);

            // ===== PROJECT LINKS =====
            const linksDiv = document.createElement("div");
            linksDiv.style.textAlign = "center";
            linksDiv.style.marginTop = "20px";
            linksDiv.style.borderTop = "1px dashed #ccc";
            linksDiv.style.paddingTop = "15px";

            const linkLabel = document.createElement("p");
            linkLabel.textContent = "Final Project Links:";
            linkLabel.style.fontWeight = "bold";
            linkLabel.style.color = TEXT_COLOR;
            linkLabel.style.marginBottom = "10px";
            linksDiv.appendChild(linkLabel);

            const link1 = document.createElement("a");
            link1.href = "https://codepen.io/jackrugile/pen/KgGzrd";
            link1.textContent = "JS Timing Clock";
            link1.target = "_blank";
            link1.style.cssText = `color:${PRIMARY_COLOR};text-decoration:none;font-weight:bold;margin:0 10px;font-size:16px;`;

            const link2 = document.createElement("a");
            link2.href = "https://codepen.io/afarrar/pen/JRaEjP";
            link2.textContent = "W3Schools JS";
            link2.target = "_blank";
            link2.style.cssText = `color:${PRIMARY_COLOR};text-decoration:none;font-weight:bold;margin:0 10px;font-size:16px;`;

            linksDiv.appendChild(link1);
            linksDiv.appendChild(document.createTextNode("|"));
            linksDiv.appendChild(link2);

            aboutSection.appendChild(linksDiv);

            const aboutFooter = document.createElement("div");
            aboutFooter.className = "about-footer";
            aboutFooter.textContent = "© Saara muhumed mohamed - Just University";
            aboutFooter.style.cssText =
                `margin-top:20px;padding-top:10px;font-weight:bold;color:${TEXT_COLOR};font-size:18px;letter-spacing:1px;`;
            aboutSection.appendChild(aboutFooter);

            main.appendChild(aboutSection);

        }
        else if (page === "contact") {
            h2.textContent = "Contact Us";

            const form = document.createElement("form");
            form.style.cssText =
                "max-width:500px;margin:20px auto;background:white;padding:30px;border-radius:10px;box-shadow:0 4px 10px rgba(0,0,0,0.1);";

            const nameInput = document.createElement("input");
            nameInput.placeholder = "Full Name";
            nameInput.style.cssText =
                "width:100%;padding:12px;margin-bottom:15px;border:1px solid #ddd;border-radius:5px;box-sizing:border-box;";

            const emailInput = document.createElement("input");
            emailInput.placeholder = "Email";
            emailInput.style.cssText =
                "width:100%;padding:12px;margin-bottom:15px;border:1px solid #ddd;border-radius:5px;box-sizing:border-box;";

            const submitBtn = document.createElement("button");
            submitBtn.textContent = "Send Message";
            submitBtn.style.cssText =
                `width:100%;background:${PRIMARY_COLOR};color:white;padding:12px 20px;border:none;border-radius:5px;cursor:pointer;font-size:16px;font-weight:bold;`;

            submitBtn.onclick = (e) => { e.preventDefault(); alert("Message Sent!"); };

            form.append(nameInput, emailInput, submitBtn);
            main.appendChild(form);
        }
    } catch (err) {
        console.error("Error in loadPage:", err);
    }
}

// ===== CREATE SERVICES GRID FUNCTION =====
function createServicesGrid(showTitle = true) {
    const servicesDiv = document.createElement("div");
    servicesDiv.style.textAlign = "center";
    if (showTitle) {
        servicesDiv.innerHTML =
            `<h2 style="color:${TEXT_COLOR}; font-size: 32px; margin-bottom: 30px;">Our Learning Services</h2>`;
    }

    const chapterButtons = [
        { name: "Chapter 7", desc: "Learn JSON, Properties & Methods", id: "chapter7", icon: "📦" },
        { name: "Chapter 8", desc: "Control HTML Elements & Styles", id: "chapter8", icon: "🌐" },
        { name: "Chapter 9", desc: "Interactive Clicks & Inputs", id: "chapter9", icon: "⚡" }
    ];

    const btnContainer = document.createElement("div");
    btnContainer.style.display = "grid";
    btnContainer.style.gridTemplateColumns = "repeat(auto-fit, minmax(280px, 1fr))"; // Responsive Grid
    btnContainer.style.gap = "30px";
    btnContainer.style.padding = "20px";

    chapterButtons.forEach(btn => {
        const card = document.createElement("div");
        card.className = "service-card";
        card.onclick = () => openService(btn.id);
        card.style.cssText =
            `background: white; padding: 20px 15px; border-radius: 15px; text-align: center; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.05); border-bottom: 4px solid ${PRIMARY_COLOR}; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 140px;`;

        const title = document.createElement("h3");
        title.textContent = btn.name;
        title.style.color = TEXT_COLOR;
        title.style.margin = "0 0 5px 0";
        title.style.fontSize = "18px";

        const desc = document.createElement("p");
        desc.textContent = btn.desc;
        desc.style.color = "#666";
        desc.style.margin = "0";
        desc.style.fontSize = "13px";

        card.appendChild(title);
        card.appendChild(desc);
        btnContainer.appendChild(card);
    });
    servicesDiv.appendChild(btnContainer);
    return servicesDiv;
}

// ===== SERVICES DATA (20 Examples each) =====
const servicesData = {
    chapter7: {
        title: "Service 1: JavaScript Objects",
        examples: [
            { title: "Creating an Object", code: `const car = {type:"Fiat", model:"500", color:"white"};\nreturn JSON.stringify(car);` },
            { title: "Accessing Property (Dot)", code: `const person = {firstName:"Abdi", lastName:"Omar"};\nreturn person.firstName;` },
            { title: "Accessing Property (Bracket)", code: `const person = {firstName:"Abdi", lastName:"Omar"};\nreturn person["lastName"];` },
            { title: "Adding Property", code: `const person = {firstName:"Abdi"};\nperson.age = 20;\nreturn JSON.stringify(person);` },
            { title: "Deleting Property", code: `const person = {firstName:"Abdi", age:20};\ndelete person.age;\nreturn JSON.stringify(person);` },
            { title: "Object Method", code: `const person = {firstName:"Abdi", lastName:"Omar", fullName: function() {return this.firstName + " " + this.lastName;}};\nreturn person.fullName();` },
            { title: "Nested Objects", code: `const myObj = {name: "Abdi", cars: {car1:"Ford", car2:"BMW"}};\nreturn myObj.cars.car2;` },
            { title: "Object.keys()", code: `const person = {firstName:"Abdi", lastName:"Omar", age:20};\nreturn Object.keys(person);` },
            { title: "Object.values()", code: `const person = {firstName:"Abdi", lastName:"Omar", age:20};\nreturn Object.values(person);` },
            { title: "Object.entries()", code: `const person = {firstName:"Abdi", age:20};\nreturn JSON.stringify(Object.entries(person));` },
            { title: "JSON.stringify()", code: `const person = {name:"Abdi", age:20};\nreturn JSON.stringify(person);` },
            { title: "JSON.parse()", code: `const txt = '{"name":"Abdi", "age":20, "city":"Mogadishu"}';\nconst obj = JSON.parse(txt);\nreturn obj.name;` },
            { title: "Object.assign()", code: `const target = {a:1, b:2};\nconst source = {b:4, c:5};\nconst returnedTarget = Object.assign(target, source);\nreturn JSON.stringify(returnedTarget);` },
            { title: "Spread Operator", code: `const first = {a:1};\nconst second = {b:2};\nconst combined = {...first, ...second};\nreturn JSON.stringify(combined);` },
            { title: "Property Shorthand", code: `const name = "Abdi";\nconst obj = {name};\nreturn JSON.stringify(obj);` },
            { title: "Method Shorthand", code: `const obj = { sum(a,b) { return a+b; } };\nreturn obj.sum(5,10);` },
            { title: "In Operator", code: `const car = {make: 'Honda', model: 'Accord'};\nreturn ('make' in car);` },
            { title: "Looping Objects", code: `const person = {fname:"Abdi", lname:"Omar", age:20};\nlet txt = "";\nfor (let x in person) { txt += person[x] + " "; }\nreturn txt;` },
            { title: "Destructuring", code: `const person = {firstName:"Abdi", lastName:"Omar"};\nconst {firstName, lastName} = person;\nreturn firstName + " " + lastName;` },
            { title: "Prevent Extensions", code: `const object1 = {};\nObject.preventExtensions(object1);\ntry { object1.property1 = 33; } catch (e) {}\nreturn Object.isExtensible(object1);` }
        ]
    },
    chapter8: {
        title: "Service 2: DOM Manipulation",
        examples: [
            { title: "getElementById", html: "<div id='d1'>Hello</div>", code: `document.getElementById('d1').innerHTML = "Hello World";` },
            { title: "Get Content", html: "<div id='d2'>Some text</div>", code: `alert(document.getElementById('d2').innerHTML);` },
            { title: "Change Color", html: "<div id='d3'>I am Pink</div>", code: `document.getElementById('d3').style.color = "${PRIMARY_COLOR}";` },
            { title: "Change Font Size", html: "<div id='d4'>Small Text</div>", code: `document.getElementById('d4').style.fontSize = "24px";` },
            { title: "Hide Element", html: "<div id='d5'>Now you see me</div>", code: `document.getElementById('d5').style.display = "none";` },
            { title: "Show Element", html: "<div id='d6' style='display:none'>Peekaboo!</div>", code: `document.getElementById('d6').style.display = "block";` },
            { title: "Change Background", html: "<div id='d7'>Background</div>", code: `document.getElementById('d7').style.background = "${SECONDARY_COLOR}";` },
            { title: "Set Attribute", html: "<img id='img1' alt='image'>", code: `document.getElementById('img1').setAttribute('src', 'placeholder.jpg');` },
            { title: "Get Attribute", html: "<div id='d9' class='myClass'></div>", code: `alert(document.getElementById('d9').getAttribute('class'));` },
            { title: "Create Element", html: "<div id='d10'></div>", code: `const p = document.createElement("p"); p.innerText="New P"; document.getElementById('d10').appendChild(p);` },
            { title: "Remove Element", html: "<div id='d11'><p id='p1'>Remove Me</p></div>", code: `const elm = document.getElementById('p1'); elm.remove();` },
            { title: "Query Selector", html: "<div class='example'>Class Item</div>", code: `document.querySelector('.example').style.color = '${PRIMARY_COLOR}';` },
            { title: "Query Selector All", html: "<span class='test'>1</span> <span class='test'>2</span>", code: `const list = document.querySelectorAll('.test'); list[0].style.color='${PRIMARY_COLOR}'; list[1].style.color='${PRIMARY_COLOR}';` },
            { title: "ClassList Add", html: "<div id='d14'>Box</div>", code: `document.getElementById('d14').classList.add('newClass'); alert(document.getElementById('d14').className);` },
            { title: "ClassList Remove", html: "<div id='d15' class='foo'>Box</div>", code: `document.getElementById('d15').classList.remove('foo'); alert(document.getElementById('d15').className);` },
            { title: "ClassList Toggle", html: "<div id='d16' class='foo'>Toggle</div>", code: `document.getElementById('d16').classList.toggle('foo');` },
            { title: "Inner Text vs HTML", html: "<div id='d17'></div>", code: `document.getElementById('d17').innerText = "<b>Bold? No.</b>";` },
            { title: "Parent Node", html: "<div id='parent'><div id='child'>Child</div></div>", code: `alert(document.getElementById('child').parentNode.id);` },
            { title: "Child Nodes", html: "<div id='list'><p>1</p><p>2</p></div>", code: `alert(document.getElementById('list').children.length);` },
            { title: "Document Title", html: "", code: `document.title = "New Title"; alert(document.title);` }
        ]
    },
    chapter9: {
        title: "Service 3: Event Handling",
        examples: [
            { title: "OnClick Alert", html: "<button id='btn1'>Click Me</button>", init: () => { document.getElementById('btn1').onclick = () => alert('Clicked!'); } },
            { title: "OnMouseOver", html: "<div id='div2' style='background:#ccc;width:50px;height:50px;'></div>", init: () => { document.getElementById('div2').onmouseover = function () { this.style.background = PRIMARY_COLOR; }; } },
            { title: "OnMouseOut", html: `<div id='div3' style='background:${PRIMARY_COLOR};width:50px;height:50px;'>Hover Out</div>`, init: () => { document.getElementById('div3').onmouseout = function () { this.style.background = '#ccc'; }; } },
            { title: "OnDarkMode", html: "<button id='btn4'>Dark Mode</button>", init: () => { document.getElementById('btn4').onclick = () => { document.body.style.background = document.body.style.background == 'black' ? '#f0f7ff' : 'black'; }; } },
            { title: "OnInput", html: "<input id='in5' placeholder='Type...'> <span id='out5'></span>", init: () => { document.getElementById('in5').oninput = function () { document.getElementById('out5').innerText = this.value; }; } },
            { title: "OnChange", html: "<select id='sel6'><option>A</option><option>B</option></select>", init: () => { document.getElementById('sel6').onchange = function () { alert('Changed to ' + this.value); }; } },
            { title: "OnFocus", html: "<input id='in7'>", init: () => { document.getElementById('in7').onfocus = function () { this.style.outline = `2px solid ${PRIMARY_COLOR}`; }; } },
            { title: "OnBlur", html: "<input id='in8'>", init: () => { document.getElementById('in8').onblur = function () { this.style.outline = 'none'; }; } },
            { title: "OnKeyDown", html: "<input id='in9'>", init: () => { document.getElementById('in9').onkeydown = () => console.log('Key Down'); } },
            { title: "OnKeyUp", html: "<input id='in10'>", init: () => { document.getElementById('in10').onkeyup = () => alert('Key Up'); } },
            { title: "AddEventListener", html: "<button id='btn11'>Listener</button>", init: () => { document.getElementById('btn11').addEventListener("click", () => alert("Hello!")); } },
            { title: "RemoveEventListener", html: "<button id='btn12'>Run Once</button>", init: () => { function handler() { alert('Ran'); document.getElementById('btn12').removeEventListener('click', handler); } document.getElementById('btn12').addEventListener('click', handler); } },
            { title: "Event Object", html: "<button id='btn13'>Event Info</button>", init: () => { document.getElementById('btn13').onclick = (e) => alert(e.type); } },
            { title: "PreventDefault", html: "<a href='#' id='link14'>Blocked Link</a>", init: () => { document.getElementById('link14').onclick = (e) => { e.preventDefault(); alert('Blocked!'); }; } },
            { title: "StopPropagation", html: "<div id='p15' style='padding:10px;background:#ddd'><button id='btn15'>Click</button></div>", init: () => { document.getElementById('p15').onclick = () => alert('Div'); document.getElementById('btn15').onclick = (e) => { e.stopPropagation(); alert('Btn only'); }; } },
            { title: "OnDbClick", html: "<button id='btn16'>Double Click</button>", init: () => { document.getElementById('btn16').ondblclick = () => alert('Double Clicked!'); } },
            { title: "OnResize", html: "<p>Resize Window for console log</p>", init: () => { window.onresize = () => console.log('Resized'); } },
            { title: "OnLoad", html: "<img src='placeholder.jpg' id='img18'>", init: () => { document.getElementById('img18').onload = () => { console.log('Image Loaded'); }; } },
            { title: "OnSubmit", html: "<form id='f19'><button>Submit</button></form>", init: () => { document.getElementById('f19').onsubmit = (e) => { e.preventDefault(); alert('Submitted'); }; } },
            { title: "OnCopy", html: "<input value='Try copying me' id='in20'>", init: () => { document.getElementById('in20').oncopy = () => alert('Copied!'); } }
        ]
    }
};

function openService(chapterName) {
    try {
        h2.textContent = "";
        p.textContent = "";
        while (main.children.length > 3) {
            main.removeChild(main.lastChild);
        }

        const content = chapterContainer;
        content.innerHTML = "";

        if (servicesData[chapterName]) {
            const data = servicesData[chapterName];
            const backBtn = document.createElement("button");
            backBtn.textContent = "← Back to Services";
            backBtn.onclick = () => loadPage('services');
            backBtn.style.marginBottom = "15px";
            backBtn.style.cssText =
                `background:${SECONDARY_COLOR};color:${TEXT_COLOR};border:none;padding:8px 15px;cursor:pointer;border-radius:5px;font-weight:bold;`;
            content.appendChild(backBtn);

            const title = document.createElement("h2");
            title.textContent = data.title;
            title.style.color = PRIMARY_COLOR;
            title.style.borderBottom = `2px solid ${SECONDARY_COLOR}`;
            title.style.paddingBottom = "10px";
            content.appendChild(title);

            data.examples.forEach((ex, index) => {
                const exDiv = document.createElement("div");
                exDiv.style.cssText =
                    "border:1px solid #eee;padding:20px;margin-bottom:20px;background:white;border-radius:10px;box-shadow:0 2px 8px rgba(0,0,0,0.05);";

                const exTitle = document.createElement("h3");
                exTitle.textContent = `${index + 1}. ${ex.title}`;
                exTitle.style.color = TEXT_COLOR;
                exTitle.style.marginTop = "0";
                exDiv.appendChild(exTitle);

                if (ex.html) {
                    const demoContainer = document.createElement("div");
                    demoContainer.style.marginBottom = "15px";
                    demoContainer.style.padding = "15px";
                    demoContainer.style.border = `2px dashed ${SECONDARY_COLOR}`;
                    demoContainer.style.borderRadius = "8px";
                    demoContainer.style.background = "#fffafa";
                    demoContainer.innerHTML = ex.html;
                    exDiv.appendChild(demoContainer);

                    if (ex.init) {
                        setTimeout(() => {
                            ex.init();
                        }, 0);
                    }
                }

                if (ex.code && !ex.init) {
                    const pre = document.createElement("pre");
                    pre.style.cssText =
                        "background:#2d2d2d;color:#f8f8f2;padding:15px;border-radius:5px;overflow-x:auto;font-family:monospace;";
                    pre.textContent = ex.code;
                    exDiv.appendChild(pre);

                    const runBtn = document.createElement("button");
                    runBtn.textContent = "▶ Run Code";
                    runBtn.style.cssText =
                        `background:${PRIMARY_COLOR};color:white;border:none;padding:8px 15px;cursor:pointer;border-radius:5px;font-weight:bold;margin-right:10px;`;

                    const outputDiv = document.createElement("div");
                    outputDiv.style.marginTop = "15px";
                    outputDiv.style.fontFamily = "monospace";
                    outputDiv.style.padding = "10px";
                    outputDiv.style.background = "#f0f0f0";
                    outputDiv.style.borderRadius = "5px";
                    outputDiv.style.borderLeft = `4px solid ${PRIMARY_COLOR}`;

                    runBtn.onclick = () => {
                        try {
                            const func = new Function(ex.code);
                            const result = func();
                            if (result !== undefined) outputDiv.textContent = "Result: " + result;
                        } catch (err) {
                            outputDiv.textContent = "Error: " + err.message;
                        }
                    };
                    exDiv.appendChild(runBtn);
                    exDiv.appendChild(outputDiv);
                } else if (ex.init) {
                    const codeDisplay = document.createElement("pre");
                    codeDisplay.style.cssText =
                        "background:#2d2d2d;color:#f8f8f2;padding:15px;border-radius:5px;overflow-x:auto;";
                    codeDisplay.textContent =
                        ex.init.toString().split('\n').slice(1, -1).join('\n').trim();
                    exDiv.appendChild(codeDisplay);
                }

                content.appendChild(exDiv);
            });
        }
    } catch (err) {
        console.error("Error in openService:", err);
    }
}

// ===== NAVIGATION LINKS =====
Object.keys(pages).forEach(page => {
    const navLink = document.createElement("a");
    navLink.textContent = page.toUpperCase();
    navLink.href = "#";
    navLink.style.cssText =
        "color:white;padding:15px 25px;text-decoration:none;display:inline-block;transition:0.3s;";

    navLink.onmouseover = () => { navLink.style.background = "rgba(255,255,255,0.2)"; };
    navLink.onmouseout = () => { navLink.style.background = "transparent"; };

    navLink.onclick = (e) => {
        e.preventDefault();
        loadPage(page);
        navBar.querySelectorAll("a").forEach(link => link.style.background = "transparent");
        navLink.style.background = "rgba(255,255,255,0.2)";
    };
    navBar.appendChild(navLink);
});

// ===== TOGGLE MENU BUTTON =====
const menuToggleBtn = document.createElement("button");
menuToggleBtn.textContent = "☰";
menuToggleBtn.style.cssText =
    `position:fixed;top:15px;left:15px;background:${PRIMARY_COLOR};color:white;border:none;padding:10px 15px;cursor:pointer;z-index:1002;border-radius:5px;font-size:20px;box-shadow:0 2px 5px rgba(0,0,0,0.2);`;
menuToggleBtn.onclick = () => {
    if (nav.style.display === "none" || nav.style.display === "") {
        nav.style.display = "block";
        const overlay = document.createElement("div");
        overlay.id = "menuOverlay";
        overlay.style.cssText =
            "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:1000;";
        overlay.onclick = () => { nav.style.display = "none"; overlay.remove(); };
        document.body.appendChild(overlay);
    } else {
        nav.style.display = "none";
        const ov = document.getElementById("menuOverlay");
        if (ov) ov.remove();
    }
};
document.body.appendChild(menuToggleBtn);

// ===== SIDEBAR LINKS =====
Object.keys(pages).forEach(page => {
    const item = document.createElement("div");
    item.textContent = page.toUpperCase();
    item.style.cssText =
        `padding:15px;cursor:pointer;background:white;color:${TEXT_COLOR};margin:10px 0;border-radius:8px;text-align:center;box-shadow:0 1px 3px rgba(0,0,0,0.1);transition:0.3s;`;
    item.onmouseover = () => {
        item.style.transform = "translateX(5px)";
        item.style.background = PRIMARY_COLOR;
        item.style.color = "white";
    };
    item.onmouseout = () => {
        item.style.transform = "translateX(0)";
        item.style.background = "white";
        item.style.color = TEXT_COLOR;
    };

    item.onclick = () => {
        loadPage(page);
        nav.style.display = "none";
        const ov = document.getElementById("menuOverlay");
        if (ov) ov.remove();
    };
    nav.appendChild(item);
});

// ===== FOOTER =====
const footer = document.createElement("footer");
footer.textContent = "© Saara Muhumed Mohamed - Just University";
footer.style.cssText =
    `background:${TEXT_COLOR};color:white;text-align:center;padding:15px;margin-top:auto;font-size:14px;`;
document.body.appendChild(footer);

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    loadPage("home");
    const firstLink = navBar.querySelector("a");
    if (firstLink) firstLink.style.background = "rgba(255,255,255,0.2)";
});
