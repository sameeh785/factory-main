"use client"

import type React from "react"
import { useState } from "react"
import Container from "@/components/common/Container"
import { Dropdown } from "@/components/ui/dropdwon"

const HeroSearch: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState("")
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedClub, setSelectedClub] = useState("")
  const [selectedComedian, setSelectedComedian] = useState("")

  const locationOptions = [
    { value: "los-angeles", label: "Los Angeles, CA" },
    { value: "new-york", label: "New York, NY" },
    { value: "chicago", label: "Chicago, IL" },
    { value: "san-francisco", label: "San Francisco, CA" },
    { value: "miami", label: "Miami, FL" },
    { value: "austin", label: "Austin, TX" },
  ]

  const dateOptions = [
    { value: "today", label: "Today" },
    { value: "tomorrow", label: "Tomorrow" },
    { value: "this-weekend", label: "This Weekend" },
    { value: "next-week", label: "Next Week" },
    { value: "this-month", label: "This Month" },
  ]

  const clubOptions = [
    { value: "comedy-store", label: "The Comedy Store" },
    { value: "laugh-factory", label: "Laugh Factory" },
    { value: "improv", label: "The Improv" },
    { value: "funny-or-die", label: "Funny or Die Clubhouse" },
    { value: "ice-house", label: "Ice House Comedy Club" },
  ]

  const comedianOptions = [
    { value: "dave-chappelle", label: "Dave Chappelle" },
    { value: "kevin-hart", label: "Kevin Hart" },
    { value: "amy-schumer", label: "Amy Schumer" },
    { value: "jerry-seinfeld", label: "Jerry Seinfeld" },
    { value: "chris-rock", label: "Chris Rock" },
    { value: "pete-holmes", label: "Pete Holmes" },
  ]

  return (
    <Container className="relative py-[27px] border-b-[1px] border-secondary-900 !px-0 h-[392px]">
      <div className="mt-[71px]">
        <p className="font-bold text-[42px]">Discover Comedy Shows</p>
        <p className="text-[16px] mt-[8px]">Ready to laugh out loud? Grab your comedy show tickets now!</p>
      </div>
      <div className="grid grid-cols-4 gap-[20px] mt-[95px]">
        <Dropdown
          label="Location"
          placeholder="Search city or venue"
          options={locationOptions}
          value={selectedLocation}
          onChange={setSelectedLocation}
        />

        <Dropdown
          label="Date"
          placeholder="Pick a show date"
          options={dateOptions}
          value={selectedDate}
          onChange={setSelectedDate}
        />

        <Dropdown
          label="Comedy Club"
          placeholder="Select a nearby club"
          options={clubOptions}
          value={selectedClub}
          onChange={setSelectedClub}
        />

        <Dropdown
          label="Comedians"
          placeholder="Find your favorite acts"
          options={comedianOptions}
          value={selectedComedian}
          onChange={setSelectedComedian}
        />
      </div>
    </Container>
  )
}

export default HeroSearch
