import tkinter as tk
from tkinter import messagebox
import cmath   # Handles real and complex roots


# Solve function
def solve():
    try:
        a = float(entry_a.get())
        b = float(entry_b.get())
        c = float(entry_c.get())

        if a == 0:
            messagebox.showerror("Error", "Coefficient a cannot be zero.")
            return

        # Discriminant
        d = b**2 - 4*a*c

        # Roots
        x1 = (-b + cmath.sqrt(d)) / (2*a)
        x2 = (-b - cmath.sqrt(d)) / (2*a)

        result_label.config(
            text=f"Root 1 = {x1:.2f}\nRoot 2 = {x2:.2f}"
        )

    except ValueError:
        messagebox.showerror("Error", "Enter valid numbers.")


# Reset function
def reset():
    entry_a.delete(0, tk.END)
    entry_b.delete(0, tk.END)
    entry_c.delete(0, tk.END)
    result_label.config(text="No computation yet")


# Main window
root = tk.Tk()
root.title("Quadratic Equation Solver")
root.geometry("420x350")


# Title
tk.Label(
    root,
    text="Quadratic Equation Solver",
    font=("Arial", 16, "bold")
).pack(pady=10)

tk.Label(root, text="ax² + bx + c = 0").pack()


# Input frame
frame = tk.Frame(root)
frame.pack(pady=20)

tk.Label(frame, text="Coefficient a").grid(row=0, column=0, padx=10, pady=5)
entry_a = tk.Entry(frame)
entry_a.grid(row=0, column=1)

tk.Label(frame, text="Coefficient b").grid(row=1, column=0, padx=10, pady=5)
entry_b = tk.Entry(frame)
entry_b.grid(row=1, column=1)

tk.Label(frame, text="Coefficient c").grid(row=2, column=0, padx=10, pady=5)
entry_c = tk.Entry(frame)
entry_c.grid(row=2, column=1)


# Buttons
btn_frame = tk.Frame(root)
btn_frame.pack(pady=10)

tk.Button(
    btn_frame,
    text="Solve Equation",
    command=solve,
    width=15
).grid(row=0, column=0, padx=10)

tk.Button(
    btn_frame,
    text="Reset",
    command=reset,
    width=15
).grid(row=0, column=1, padx=10)


# Result
result_label = tk.Label(
    root,
    text="No computation yet",
    font=("Arial", 11)
)
result_label.pack(pady=20)


root.mainloop()
