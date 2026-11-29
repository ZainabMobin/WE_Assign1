import LoginForm from "./LoginForm.jsx";

export default function LoginWrapper(){

    return(
        <>
        <main id="login-wrapper">
            <section id="login-card">
                <h1>Borrower Login</h1>
                <p>Sign in with registered NUST account to proceed</p>

                <LoginForm/>

                <div id="login-message" role="status" aria-live="polite" hidden></div>
            </section>
        </main>
        </>
    );
}