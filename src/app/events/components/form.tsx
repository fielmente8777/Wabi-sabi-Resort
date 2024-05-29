import { FillPhone } from "@/icons/icons";
import React from "react";

function Form() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 bg-primary rounded-sm">
      <div className="md:p-8 py-8">
        <h2 className="md:text-3xl text-2xl text-secondary font-semibold">
          Your Next Event Starts Here!
        </h2>
        <form className="mt-6 flex flex-col gap-6">
          <div className="flex md:flex-row flex-col items-center gap-5 ">
            <div className="flex items-center gap-2 border border-secondary w-full px-3">
              <FillPhone color="#D1BA97" />
              <input
                type="text"
                placeholder="Your Name*"
                className="w-full bg-transparent rounded-sm outline-none py-3 placeholder:text-secondary text-secondary"
              />
            </div>
            <div className="flex items-center gap-2 border border-secondary w-full px-3">
              <FillPhone color="#D1BA97" />
              <input
                type="text"
                placeholder="Your Phone Number*"
                className="w-full bg-transparent rounded-sm outline-none py-3 placeholder:text-secondary text-secondary"
              />
            </div>
          </div>

          <div className="flex md:flex-row flex-col items-center gap-5 ">
            <div className="flex items-center gap-2 border border-secondary w-full px-3">
              <FillPhone color="#D1BA97" />
              <input
                type="email"
                required
                placeholder="Your Email"
                className="w-full bg-transparent rounded-sm outline-none py-3 placeholder:text-secondary text-secondary"
              />
            </div>
            <div className="flex items-center gap-2 border border-secondary w-full px-3">
              <FillPhone color="#D1BA97" />
              <input
                type="text"
                required
                placeholder="Event Date"
                className="w-full bg-transparent rounded-sm outline-none py-3 placeholder:text-secondary text-secondary"
              />
            </div>
          </div>

          <div className="flex md:flex-row flex-col items-center gap-5 ">
            <div className="flex items-center gap-2 border border-secondary w-full px-3">
              <FillPhone color="#D1BA97" />
              <input
                type="email"
                required
                placeholder="Your Email"
                className="w-full bg-transparent rounded-sm outline-none py-3 placeholder:text-secondary text-secondary"
              />
            </div>
          </div>

          <div className="flex md:flex-row flex-col items-center gap-5 ">
            <div className="flex  gap-2 border border-secondary w-full px-3">
              <div className="mt-3">
                <FillPhone color="#D1BA97" />
              </div>
              <textarea
                rows={6}
                required
                placeholder="Is there anything else we should know?"
                className="w-full text-md bg-transparent rounded-sm outline-none py-3 placeholder:text-secondary text-secondary"
              />
            </div>
          </div>

          <div>
            <button className="bg-secondary border border-secondary px-6 py-2 rounded-sm text-md font-medium uppercase hover:bg-transparent duration-300 hover:text-white active:scale-90">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Form;
