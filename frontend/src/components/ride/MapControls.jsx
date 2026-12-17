import PropTypes from "prop-types";
import { Focus, Minus, Plus } from "lucide-react";

const BTN_CLASS =
  "w-11 h-11 rounded-full border transition-colors cursor-pointer flex items-center justify-center bg-white text-neutral-900 border-neutral-200 hover:bg-neutral-100 dark:bg-neutral-900 dark:text-white dark:border-neutral-700 dark:hover:bg-neutral-800";

const MapControls = ({ onRecenter, onZoomIn, onZoomOut }) => (
  <div className="kb absolute bottom-8 right-6 sm:right-8 z-30 flex flex-col space-y-2.5">
    <button
      type="button"
      onClick={onRecenter}
      className={BTN_CLASS}
      title="Recenter Map"
      aria-label="Recenter Map"
    >
      <Focus className="font-bold" size={20} />
    </button>

    <button
      type="button"
      onClick={onZoomIn}
      className={BTN_CLASS}
      title="Zoom In"
      aria-label="Zoom In"
    >
      <Plus className="font-bold" size={20} />
    </button>

    <button
      type="button"
      onClick={onZoomOut}
      className={BTN_CLASS}
      title="Zoom Out"
      aria-label="Zoom Out"
    >
      <Minus className="font-bold" size={20} />
    </button>
  </div>
);

MapControls.propTypes = {
  onRecenter: PropTypes.func.isRequired,
  onZoomIn: PropTypes.func.isRequired,
  onZoomOut: PropTypes.func.isRequired,
};

export default MapControls;
