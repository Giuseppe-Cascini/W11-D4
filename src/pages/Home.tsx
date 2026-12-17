
import { Form } from "react-bootstrap";

const Home = () => {

    return (
        <>
            <h1>Benvenuti su SpaceFlight News</h1>
            <p>Le ultime notizie sui voli spaziali</p>
            <p>37270 articoli disponibili</p>
            <Form>
                <Form.Control
                    type="search"
                    name="search"
                    placeholder="Cerca un lavoro..."
                    aria-label="Cerca un lavoro"
                />
            </Form>
        </>
    )
}
export default Home;