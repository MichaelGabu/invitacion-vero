import { useState } from 'react'
import Icon from '../Icons'

function InstallInstructions() {
  if (location.protocol === 'file:') {
    return <p>Abre el enlace de la invitación en tu navegador para agregarla al inicio.</p>
  }
  if (/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
    return <ol>
      <li>Abre esta invitación en Safari y toca <strong>Compartir</strong>.</li>
      <li>Elige <strong>Agregar a Inicio</strong>.</li>
      <li>Activa <strong>Abrir como app web</strong> si aparece y toca <strong>Agregar</strong>.</li>
    </ol>
  }
  if (/Android/i.test(navigator.userAgent)) {
    return <ol>
      <li>Abre esta invitación en Chrome y toca el menú <strong>⋮</strong>.</li>
      <li>Elige <strong>Agregar a la pantalla principal</strong> o <strong>Instalar aplicación</strong> y confirma.</li>
    </ol>
  }
  return <p>Abre este enlace en tu celular para agregar la invitación a la pantalla de inicio.</p>
}

export default function SaveInvitation({ requestInstall }: { requestInstall: () => Promise<boolean> }) {
  const [showHelp, setShowHelp] = useState(false)

  return <div className="guardar-invitacion">
    <button type="button" className="button" aria-expanded={showHelp} aria-controls="guardar-ayuda"
      onClick={async () => {
        if (showHelp) setShowHelp(false)
        else if (!await requestInstall()) setShowHelp(true)
      }}>
      <Icon name="plus-square" size={20} />
      <span className="button__text">Agregar a inicio</span>
    </button>
    <div id="guardar-ayuda" hidden={!showHelp} className="guardar-invitacion__ayuda">
      {showHelp && <InstallInstructions />}
    </div>
  </div>
}
