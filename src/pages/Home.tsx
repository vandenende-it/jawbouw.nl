import Hero from '../components/Hero'
import Services from '../components/Services'
import Projects from '../components/Projects'
import About from '../components/About'
import ContactForm from '../components/ContactForm'
import { Helmet } from 'react-helmet-async'


export default function Home() {
    return (
        <>
            <Helmet>
                <title>Aannemer Noordwijk | Specialist in Aanbouw &amp; Verbouw | J.A. van der Wiel</title>
                <meta name="description" content="Op zoek naar een betrouwbare aannemer in Noordwijk voor uw aanbouw, verbouw of renovatie? J.A. van der Wiel levert maatwerk en vakmanschap." />
            </Helmet>
            <Hero />
            <Services />
            <Projects />
            <About />
            <ContactForm />
        </>
    )
}
