import { Helmet } from 'react-helmet-async'
import ContactForm from '../components/ContactForm'

export default function Contact() {
    return (
        <>
            <Helmet>
                <title>Contact | Aannemer Noordwijk | J.A. van der Wiel</title>
                <meta name="description" content="Neem contact op met J.A. van der Wiel in Noordwijk voor een vrijblijvende offerte voor uw volgende bouwproject, aanbouw of renovatie." />
            </Helmet>
            <ContactForm />
        </>
    )
}
