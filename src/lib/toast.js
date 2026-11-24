
import { toast as sonnerToast } from "sonner";

const toast = {
  success: (message, options) =>
    sonnerToast.success(message, options),

  error: (message, options) =>
    sonnerToast.error(message, options),

  info: (message, options) =>
    sonnerToast.info(message, options),

  warning: (message, options) =>
    sonnerToast.warning(message, options),

  loading: (message, options) =>
    sonnerToast.loading(message, options),

  dismiss: (id) =>
    sonnerToast.dismiss(id),
};

export default toast;
