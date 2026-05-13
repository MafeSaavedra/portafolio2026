import Button, { ButtonGroup } from '../Button/Button'
import SectionTitle from '../SectionTitle/SectionTitle'
import './Contact.css'

function Contact() {
  return (
    <section className="section-card" id="contacto">
      <SectionTitle title="Contacto" subtitle="Hablemos" />
      <p className="contact-lead">
        ¿Tienes una idea, proyecto o plataforma en mente?
      </p>
      <p className="contact-sub">
        Me encantaría ayudarte a construir una experiencia web moderna y
        funcional.
      </p>
      <ButtonGroup className="contact-links">
        <Button
          label="Enviar correo"
          href="mailto:fernandasaavedra18@hotmail.com"
        />
        <Button
          label="LinkedIn"
          href="https://www.linkedin.com/in/mariafernandasaavedra"
          variant="secondary"
          target="_blank"
        />
        <Button label="GitHub" href="#" variant="secondary" />
      </ButtonGroup>
    </section>
  )
}

export default Contact
