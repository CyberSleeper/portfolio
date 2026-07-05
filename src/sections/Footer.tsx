export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <div className="flex justify-center items-center text-center align-middle h-14 bg-dark-darkGrey">
      <p>
        All rights reserved © {year} <span className="font-bold">Mahartha Gemilang</span>
      </p>
    </div>
  )
}
