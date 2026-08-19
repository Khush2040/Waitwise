# Waitwise

### Know your wait before you leave.

Waitwise is a frontend product concept designed to make waiting more predictable.

Instead of arriving at a venue and discovering an uncertain wait, Waitwise lets people check the current wait, join only when needed, track their position, and arrive when it is their turn.

## Product Flow

**CHECK -> JOIN -> TRACK -> ARRIVE**

### CHECK

See the current sample wait before deciding whether to go.

### JOIN

If there is a wait, take a place in the queue.

### TRACK

Track your position, people ahead, estimated wait, and queue progress.

### ARRIVE

Know when it is time to show up.

## Product Demonstration

The homepage includes an interactive client-side queue simulation.

Users can:

- Check a venue's current sample wait
- Switch between different venue environments
- Join a queue when a wait exists
- Track their position
- Move the queue forward
- Observe changes in estimated wait and progress
- Experience the final "your turn" state

The demonstration is intentionally client-side and uses sample data.

## Tech Stack

- React
- Vite
- JavaScript
- Tailwind CSS

## Design Approach

The homepage was designed around one product insight:

> **Waiting isn't the problem. Uncertainty is.**

Rather than presenting Waitwise as a generic queue-ticket application, the experience starts with **CHECK**.

The user decides whether to join only after seeing the current wait.

This creates the product flow:

**CHECK -> JOIN -> TRACK -> ARRIVE**

The interface prioritizes product demonstration over fabricated marketing proof.

## Honesty

All queue information displayed in the interactive demo is **client-side sample data**.

It does not represent live queue information from real businesses.

This project intentionally does not use:

- Fabricated testimonials
- Fake customer logos
- Fake user counts
- Fake ratings
- Fake business statistics
- Fabricated customer claims

The goal is to demonstrate the product through the interface and interaction itself.

## Responsive Design

The homepage is designed and tested for:

- 390px mobile
- 1440px desktop

The layout is responsive and designed to avoid horizontal scrolling across the target screen sizes.

## Challenge

Built for the **Acdyon Technologies Frontend Challenge - Part 2: The Premium Home Page**.

The challenge focuses on frontend craft, product thinking, responsive implementation, meaningful interaction, honesty, and the ability to explain engineering and design decisions.

## Project Structure

```text
src/
  components/
  hooks/
  data/
  App.jsx
  main.jsx

public/