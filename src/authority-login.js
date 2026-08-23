// ======================================
// AUTHORITY LOGIN ACCOUNTS
// ======================================

const AUTHORITY_ACCOUNTS = [

    {
        email: "road@civicplus.com",
        password: "road123",
        authorityId: "AUTH-001",
        name: "Road Department Officer",
        department: "ROAD"
    },

    {
        email: "water@civicplus.com",
        password: "water123",
        authorityId: "AUTH-002",
        name: "Water Department Officer",
        department: "WATER"
    },

    {
        email: "garbage@civicplus.com",
        password: "garbage123",
        authorityId: "AUTH-003",
        name: "Garbage Department Officer",
        department: "GARBAGE"
    },

    {
        email: "sanitation@civicplus.com",
        password: "sanitation123",
        authorityId: "AUTH-004",
        name: "Sanitation Department Officer",
        department: "SANITATION"
    },

    {
        email: "electricity@civicplus.com",
        password: "electricity123",
        authorityId: "AUTH-005",
        name: "Electricity Department Officer",
        department: "ELECTRICITY"
    }

];


// ======================================
// LOGIN
// ======================================

const loginForm =
    document.querySelector("#authorityLoginForm");

const errorMessage =
    document.querySelector("#loginError");


if (loginForm) {

    loginForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const email =
            document
                .querySelector("#authorityEmail")
                .value
                .trim()
                .toLowerCase();

        const password =
            document
                .querySelector("#authorityPassword")
                .value;


        // Find matching department account
        const authority =
            AUTHORITY_ACCOUNTS.find(account =>
                account.email.toLowerCase() === email &&
                account.password === password
            );


        // Invalid login
        if (!authority) {

            errorMessage.textContent =
                "Invalid department email or password.";

            return;
        }


        // ======================================
        // SAVE LOGGED-IN DEPARTMENT
        // ======================================

        sessionStorage.setItem(
            "authoritySession",
            JSON.stringify({
                authorityId: authority.authorityId,
                name: authority.name,
                department: authority.department
            })
        );


        // ======================================
        // OPEN AUTHORITY DASHBOARD
        // ======================================

        window.location.href = "/authority.html";

    });

}