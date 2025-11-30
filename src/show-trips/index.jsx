import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaMapMarkerAlt, FaUtensils } from "react-icons/fa";
import { BsSunrise, BsCloudSun, BsMoonStars } from "react-icons/bs";



const Tag = ({ children }) => (
  <span className="text-gray-600 bg-gray-100 px-2 py-1 rounded-md text-xs">{children}</span>
);

function HotelCard({ hotel }) {
  return (
    <div className="bg-white shadow-md rounded-xl overflow-hidden w-full">
      <div className="relative">
        {hotel.img ? (
          // eslint-disable-next-line jsx-a11y/img-redundant-alt
          <img src={hotel.img} alt={hotel.name || "hotel image"} className="h-48 w-full object-cover" />
        ) : (
          <div className="h-48 w-full bg-gray-200 flex items-center justify-center">No Image</div>
        )}
        <span className="absolute top-3 right-3 bg-white text-orange-600 px-3 py-1 text-sm rounded-full shadow">⭐ {hotel.rating || "--"}</span>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold">{hotel.name}</h3>
        <p className="flex items-center gap-2 text-gray-600 text-sm mt-1"><FaMapMarkerAlt /> {hotel.location}</p>

        <div className="flex flex-wrap gap-2 mt-3">{(hotel.tags || []).map((t) => <Tag key={t}>{t}</Tag>)}</div>

        <div className="flex justify-between items-center mt-4">
          <p className="text-xl font-semibold">${hotel.price || "--"} <span className="text-gray-600 text-sm">/ night</span></p>
          <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600">View Details</button>
        </div>
      </div>
    </div>
  );
}

function ItineraryItem({ item }) {
  // Support several shapes: item may be a string, or may have title/description/theme/activity
  const title = item?.title || item?.name || item?.theme || item?.activity || item?.heading || "";
  const description = item?.description || item?.desc || item?.details || "";
  const time = item?.time || item?.period || "";
  const location = item?.location || "";
  const icon = item?.icon || <BsCloudSun />;

  // If item is a plain string, render it as a description
  const isString = typeof item === "string";

  return (
    <div className="bg-white shadow p-5 rounded-xl w-full mb-4">
      <div className="flex items-center text-gray-600 text-sm gap-2">{icon}<span className="font-semibold">{time}</span></div>
      {isString ? (
        <p className="text-gray-700 mt-2">{item}</p>
      ) : (
        <>
          {title ? <h3 className="mt-2 text-lg font-bold">{title}</h3> : null}
          {location ? <p className="flex items-center gap-2 text-gray-600 mt-1 text-sm"><FaMapMarkerAlt /> {location}</p> : null}
          {description ? <p className="text-gray-700 mt-2">{description}</p> : null}
          {/* If no title/description but item has other keys, show JSON preview */}
          {!title && !description && !isString && (
            <pre className="text-xs text-gray-500 mt-2 whitespace-pre-wrap">{JSON.stringify(item)}</pre>
          )}
        </>
      )}
    </div>
  );
}

function ItineraryDay({ title, dayData }) {
  const segments = ["morning", "afternoon", "evening", "dinner"];

  // If dayData is an array of items, render them in order
  if (Array.isArray(dayData)) {
    return (
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3">{title}</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {dayData.map((it, i) => (
            <ItineraryItem key={`item-${i}`} item={it} />
          ))}
        </div>
      </div>
    );
  }

  // If dayData is an object, try segmented rendering; if segments empty, try any array-like values
  const hasSegmentData = segments.some((seg) => {
    const v = dayData?.[seg];
    return (Array.isArray(v) && v.length > 0) || (!!v && !Array.isArray(v));
  });

  if (hasSegmentData) {
    return (
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3">{title}</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {segments.map((seg) => {
            const items = dayData?.[seg] || [];
            const list = Array.isArray(items) ? items : items ? [items] : [];
            return (
              <div key={seg}>
                {list.map((it, i) => (
                  <ItineraryItem key={`${seg}-${i}`} item={it} />
                ))}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // As fallback: if dayData has other keys with array values, render those
  const fallbackLists = Object.keys(dayData || {}).filter((k) => Array.isArray(dayData[k]) && dayData[k].length > 0);
  if (fallbackLists.length > 0) {
    return (
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3">{title}</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {fallbackLists.map((k) => (
            <div key={k}>
              {dayData[k].map((it, i) => (
                <ItineraryItem key={`${k}-${i}`} item={it} />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // No data found for this day
  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold mb-3">{title}</h3>
      <div className="text-gray-600">No itinerary items for this day.</div>
    </div>
  );
}

function BudgetTips({ tips }) {
  if (!tips || tips.length === 0) return null;

  const renderTipItem = (t, i) => {
    if (typeof t === "string") {
      return <li key={i}>{t}</li>;
    }

    // If tip is object with category and tips array
    if (t && typeof t === "object") {
      const category = t.category || t.title || null;
      const inner = t.tips || t.items || t.points || null;

      if (category && Array.isArray(inner)) {
        return (
          <li key={i}>
            <div className="font-semibold">{category}</div>
            <ul className="list-disc list-inside ml-4 mt-2">
              {inner.map((it, j) => (
                <li key={j}>{typeof it === "string" ? it : JSON.stringify(it)}</li>
              ))}
            </ul>
          </li>
        );
      }

      // If object with tips as string
      if (category && typeof inner === "string") {
        return (
          <li key={i}>
            <div className="font-semibold">{category}</div>
            <div className="text-gray-700">{inner}</div>
          </li>
        );
      }

      // Generic object fallback
      return <li key={i}>{JSON.stringify(t)}</li>;
    }

    return <li key={i}>{String(t)}</li>;
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h3 className="text-lg font-semibold mb-3">Budget Tips</h3>
      <ul className="list-disc list-inside space-y-2 text-gray-700">{tips.map((t, i) => renderTipItem(t, i))}</ul>
    </div>
  );
}

const ShowTravelPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const trip = state?.trip;

  // If trip is not provided, fall back to sample data for preview
  const hotels = trip?.hotels || sampleHotels;
  const itinerary = trip?.itinerary || sampleItinerary;
  const tips = trip?.budget_tips || trip?.budgetTips || [];
  // Normalize different itinerary shapes (array of items, object with days, or segmented days)
  const normalizeItinerary = (it) => {
    if (!it) return {};

    // If it's already an array, handle two common array shapes:
    // 1) array of day-objects: { day: 1, theme, activities: [...] }
    // 2) array of itinerary items: { day, title, time, description }
    if (Array.isArray(it)) {
      const days = {};
      it.forEach((item) => {
        // If this array item contains an activities array, treat it as a day object
        if (Array.isArray(item.activities)) {
          const dayField = item.day || item.dayNumber || item.day_num || item.day_label || 1;
          const n = typeof dayField === "number" ? dayField : (String(dayField).match(/\d+/) || [1])[0];
          const key = `day_${n}`;
          if (!days[key]) days[key] = { morning: [], afternoon: [], evening: [], dinner: [] };

          item.activities.forEach((act) => {
            const timeLabel = (act.time || "").toString().toLowerCase();
            let seg = "morning";
            if (timeLabel.includes("afternoon")) seg = "afternoon";
            else if (timeLabel.includes("evening")) seg = "evening";
            else if (timeLabel.includes("dinner") || timeLabel.includes("night")) seg = "dinner";

            const mapped = {
              time: act.time || "",
              title: item.theme || act.title || "",
              description: act.description || act.desc || "",
              location: act.location || "",
            };
            days[key][seg].push(mapped);
          });
          return;
        }

        // Otherwise treat as individual itinerary item
        const dayField = item.day || item.dayNumber || item.day_num || item.day_label;
        let key = "day_1";
        if (dayField !== undefined && dayField !== null) {
          const n = typeof dayField === "number" ? dayField : (String(dayField).match(/\d+/) || [1])[0];
          key = `day_${n}`;
        }
        if (!days[key]) days[key] = [];
        days[key].push(item);
      });
      return days;
    }

    // If it's an object with numeric or day_* keys, return as-is
    return it;
  };

  const normalizedItinerary = normalizeItinerary(itinerary);
  // normalize day keys: accept day_1 / day1
  const day1 = normalizedItinerary.day_1 || normalizedItinerary.day1 || normalizedItinerary["day_1"] || normalizedItinerary["1"] || normalizedItinerary[1] || {};
  const day2 = normalizedItinerary.day_2 || normalizedItinerary.day2 || normalizedItinerary["day_2"] || normalizedItinerary["2"] || normalizedItinerary[2] || {};

  return (
    <div className="p-8 bg-[#fdf7f2] min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Your Travel <span className="text-orange-500">Itinerary</span></h1>

        {/* Hotels */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold flex items-center gap-2 mb-4"><span className="text-orange-500 text-2xl">📍</span> Recommended Hotels</h2>
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {hotels.length ? hotels.map((h, i) => <HotelCard key={i} hotel={h} />) : <div className="text-gray-600">No hotels available.</div>}
          </div>
        </div>

        {/* Itinerary */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold flex items-center gap-2 mb-4"><span className="text-orange-500 text-2xl">📅</span> Your Itinerary</h2>
          <div className="flex gap-4 mb-6"><span className="bg-orange-500 text-white px-4 py-1 rounded-full">Day 1</span><span className="bg-orange-500 text-white px-4 py-1 rounded-full">Day 2</span></div>

          <ItineraryDay title="Day 1" dayData={day1} />
          <ItineraryDay title="Day 2" dayData={day2} />
        </div>

        {/* Budget Tips */}
        <div className="mb-12">{tips.length ? <BudgetTips tips={tips} /> : <div className="text-gray-600">No budget tips provided.</div>}</div>

        {/* If no trip in state, show button to go back generate */}
        {!trip && (
          <div className="mt-6">
            <p className="text-gray-600 mb-3">This is sample data. Generate a trip to view AI results.</p>
            <button onClick={() => navigate('/create-trip')} className="bg-orange-500 text-white px-4 py-2 rounded">Create Trip</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShowTravelPage;
