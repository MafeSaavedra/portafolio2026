import Button, { ButtonGroup } from '../Button/Button'
import fotoPresentacion from '../../assets/FotoPresentacion.png'
import { WHATSAPP_CONTACT_HREF } from '../../config/whatsapp'
import './SidebarProfile.css'

function SidebarProfile() {
  return (
    <article className="profile-card">
      <h2 className="profile-name">
        <span>María Fernanda</span>
        <span>Saavedra</span>
      </h2>
      <div className="avatar">
        <img src={fotoPresentacion} alt="María Fernanda Saavedra" />
      </div>
      <p className="profile-role">
        <span>Desarrolladora</span>
        <span>Full Stack</span>
      </p>
      <div className="profile-contact-cta">
        <ButtonGroup>
          <Button
            label="Contáctame"
            href={WHATSAPP_CONTACT_HREF}
            target="_blank"
          />
        </ButtonGroup>
      </div>
      <p className="profile-location">
        <span>Localizada en:</span>
        <strong>Medellín, Colombia</strong>
      </p>
    </article>
  )
}

export default SidebarProfile
