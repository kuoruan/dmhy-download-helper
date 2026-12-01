export const shiftKeyMixin = {
  data() {
    return {
      isShiftPressed: false
    }
  },
  created() {
    this._shiftKeyHandler = e => {
      this.isShiftPressed = e.shiftKey
    }
    window.addEventListener('keydown', this._shiftKeyHandler)
    window.addEventListener('keyup', this._shiftKeyHandler)
  },
  beforeDestroy() {
    window.removeEventListener('keydown', this._shiftKeyHandler)
    window.removeEventListener('keyup', this._shiftKeyHandler)
  }
}
