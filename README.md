# TeeSniper

TeeSniper let you create watches over date and timespan of your choosing on your favorite golf clubs in Sweden. As soon as a tee-time matching your watch becomes available you get notified.
Never miss a tee-time again!

Link to site: https://teesniper.se/ [currently down due to off-season]

<img src="frontend/public/readmelp.png" style="width: 70%;">

# Creating a watch

- Choose date from calender
- Choose between what times you would like to start
- Choose how many players
- Choose golf club
- Choose course
- Create watch and TeeSniper will do the rest

<img src="frontend/public/readmedashboard.png" style="width: 70%;">

# Tech-stack

Deployed on a digitalocean VPS with nginx.

Backend (node)

- express server
- better-sqlite3 database
- Continuous tracking with node-cron jobs
- Resend integration for notification
- email/password authentication

Frontend (react)

- React JS
- Tailwindcss for styling
- Vite for fast builds
