# OpenCV

Python scripts exploring webcam capture with OpenCV (`cv2`) and hand-landmark mouse cursor control using MediaPipe and PyAutoGUI.

## Files

- `tes.py` — Prints the active Python interpreter version (`sys.version`).
- `cek_jalur.py` — Prints the installed `mediapipe` module path (`mp.__file__`).
- `tesOpenCV.py` — Prints `cv2.__version__`, opens webcam index `0` (`cv2.VideoCapture(0)`), and displays a live `'Hand Scanner Test'` window until `q` is pressed.
- `tesKlikKiri.py` — Real-time hand-tracking virtual mouse (`Hand Scanner Mouse`):
  - Captures webcam frames (`160x120`), flips horizontally, and processes every 2nd frame with `mp.solutions.hands.Hands(max_num_hands=1, min_detection_confidence=0.8)`.
  - Maps index fingertip landmark (`8`) to screen coordinates (`pyautogui.size()`) with exponential smoothing (`alpha = 0.2`).
  - Triggers `pyautogui.mouseDown()` / `mouseUp()` when Euclidean distance between index tip (`8`) and middle fingertip (`12`) crosses `threshold = 0.05`.
  - Draws hand landmarks via `mp.solutions.drawing_utils`.

## Key Concepts

- Webcam capture and frame display (`cv2.VideoCapture`, `cv2.imshow`, `cv2.flip`, `cv2.resize`)
- Single-hand 21-landmark detection with MediaPipe Hands
- Cursor coordinate smoothing and pinch/finger-proximity click detection

## How to Run

1. Install dependencies in a Python environment:
   ```bash
   pip install opencv-python mediapipe pyautogui
   ```
2. Run any script from this directory:
   ```bash
   python tesOpenCV.py
   python tesKlikKiri.py
   ```
   Press `q` in the OpenCV window to quit.
