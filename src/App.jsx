import React, { useState, useEffect, useRef } from 'react';
import { fetchDoctors } from './api'; // Assume api.js handles fetching the doctor data
import './App.css'; // Add your CSS styles here


const App = () => {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [consultType, setConsultType] = useState(''); // Video Consult / In Clinic
  const [specialities, setSpecialities] = useState([]); // Multi-checkbox filter
  const [specialitiesDropdownOpen, setSpecialitiesDropdownOpen] = useState(false);
  const [sortOption, setSortOption] = useState(''); // Sorting filter
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [displayedDoctors, setDisplayedDoctors] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMoreDoctors, setHasMoreDoctors] = useState(true);
  const dropdownRef = useRef(null);
  
  const DOCTORS_PER_PAGE = 6;

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await fetchDoctors();
        if (data && !data.error) {
          setDoctors(data);
          setFilteredDoctors(data);
        } else {
          console.error('Failed to fetch doctors');
        }
      } catch (error) {
        console.error('Error fetching doctors:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Apply dark mode class to body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setSpecialitiesDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Infinite scroll detection
  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const scrollTop = document.documentElement.scrollTop;
      const clientHeight = document.documentElement.clientHeight;
      
      // Trigger when user is 300px from the bottom
      if (scrollTop + clientHeight >= scrollHeight - 300 && !loadingMore && hasMoreDoctors) {
        loadMoreDoctors();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadingMore, hasMoreDoctors, currentPage, filteredDoctors]);

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleConsultTypeChange = (e) => {
    setConsultType(e.target.value);
  };

  const handleSpecialityToggle = (speciality) => {
    setSpecialities(prev => {
      if (prev.includes(speciality)) {
        return prev.filter(s => s !== speciality);
      } else {
        return [...prev, speciality];
      }
    });
  };

  const handleSpecialitiesDropdownToggle = () => {
    setSpecialitiesDropdownOpen(!specialitiesDropdownOpen);
  };

  const handleSortChange = (e) => {
    setSortOption(e.target.value);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const loadMoreDoctors = () => {
    if (loadingMore || !hasMoreDoctors) return;
    
    setLoadingMore(true);
    
    // Simulate loading delay for better UX
    setTimeout(() => {
      const startIndex = currentPage * DOCTORS_PER_PAGE;
      const endIndex = startIndex + DOCTORS_PER_PAGE;
      const newDoctors = filteredDoctors.slice(startIndex, endIndex);
      
      if (newDoctors.length === 0) {
        setHasMoreDoctors(false);
      } else {
        setDisplayedDoctors(prev => [...prev, ...newDoctors]);
        setCurrentPage(prev => prev + 1);
      }
      
      setLoadingMore(false);
    }, 800); // 800ms delay to show loading state
  };

  useEffect(() => {
    let filteredData = doctors.filter((doctor) => {
      // Filter by search query
      const matchesSearch =
        doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doctor.doctor_introduction
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

      // Filter by consult type
      const matchesConsultType =
        consultType === '' || doctor.consult_type === consultType;

      // Filter by specialities
      const matchesSpecialities =
        specialities.length === 0 ||
        (doctor.specialities && Array.isArray(doctor.specialities) &&
         doctor.specialities.some((speciality) =>
           specialities.includes(speciality.name)
         ));

      return matchesSearch && matchesConsultType && matchesSpecialities;
    });

    // Sorting
    if (sortOption === 'fees') {
      filteredData = filteredData.sort((a, b) => parseInt(a.fees) - parseInt(b.fees));
    } else if (sortOption === 'experience') {
      filteredData = filteredData.sort(
        (a, b) => parseInt(b.experience) - parseInt(a.experience)
      );
    }

    setFilteredDoctors(filteredData);
    
    // Reset pagination when filters change
    setCurrentPage(1);
    setHasMoreDoctors(true);
    const initialDoctors = filteredData.slice(0, DOCTORS_PER_PAGE);
    setDisplayedDoctors(initialDoctors);
    setHasMoreDoctors(filteredData.length > DOCTORS_PER_PAGE);
  }, [searchQuery, consultType, specialities, sortOption, doctors]);

  const specialitiesOptions = [...new Set(doctors.flatMap((doctor) => 
    doctor.specialities && Array.isArray(doctor.specialities) 
      ? doctor.specialities.map((s) => s.name).filter(Boolean)
      : []
  ))];

  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
      {/* Modern Header */}
      <header className="app-header">
        <div className="header-content" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 2rem'}}>
          <div style={{width: '80px'}}></div>
          <div className="logo-section" style={{textAlign: 'center'}}>
            <div className="logo">
              <div className="logo-icon">🏥</div>
              <h1>CareConnect</h1>
            </div>
            <p className="tagline">Find the best doctors near you</p>
          </div>
          <button 
            onClick={toggleDarkMode}
            className="dark-mode-toggle"
          >
            {darkMode ? '☀️' : '🌙'}
            <span style={{fontSize: '14px', fontWeight: '500'}}>
              {darkMode ? 'Light' : 'Dark'}
            </span>
          </button>
        </div>
      </header>

      {/* Hero Section with Search */}
      <section className="hero-section">
        <div className="hero-content">
          <h2 className="hero-title">Discover Healthcare Excellence</h2>
          <p className="hero-subtitle">Connect with qualified doctors and book appointments with ease</p>
          
          {/* Enhanced Filter Panel */}
          <div className="filters-container">
            <h3 className="filters-title">Refine Your Search</h3>
            <div className="filters-grid">
              {/* Consult Type Filter */}
              <div className="filter-group">
                <label className="filter-label">
                  <svg className="filter-icon" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M3.25 4A2.25 2.25 0 001 6.25v7.5A2.25 2.25 0 003.25 16h7.5A2.25 2.25 0 0013 13.75v-7.5A2.25 2.25 0 0010.75 4h-7.5zM19 4.75a.75.75 0 00-1.28-.53L15 6.94V5.75a.75.75 0 00-.75-.75H11a.75.75 0 00-.75.75v4.5c0 .414.336.75.75.75h3.25a.75.75 0 00.75-.75V9.06l2.72 2.72a.75.75 0 001.28-.53V4.75z" />
                  </svg>
                  Consultation Type
                </label>
                <select 
                  onChange={handleConsultTypeChange} 
                  value={consultType}
                  className="filter-select"
                >
                  <option value="">All Types</option>
                  <option value="videoConsult">📹 Video Consult</option>
                  <option value="inClinic">🏥 In Clinic</option>
                </select>
              </div>

              {/* Specialities Filter */}
              <div className="filter-group">
                <label className="filter-label">
                  <svg className="filter-icon" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 2a6 6 0 00-6 6v3.999h-.707a.707.707 0 100 1.414H4.5a.707.707 0 000-1.414H4V8a6 6 0 1112 0v3.999h-.207a.707.707 0 100 1.414h1.414a.707.707 0 000-1.414H16V8a6 6 0 00-6-6z"/>
                  </svg>
                  Medical Specialties
                </label>
                <div className="custom-dropdown" data-testid="speciality-select" ref={dropdownRef}>
                  <button
                    type="button"
                    className="dropdown-toggle"
                    onClick={handleSpecialitiesDropdownToggle}
                    aria-expanded={specialitiesDropdownOpen}
                  >
                    <span className="dropdown-text">
                      {specialities.length === 0 
                        ? 'Select Specialties' 
                        : specialities.length === 1 
                          ? specialities[0]
                          : `${specialities.length} specialties selected`
                      }
                    </span>
                    <svg 
                      className={`dropdown-arrow ${specialitiesDropdownOpen ? 'open' : ''}`} 
                      viewBox="0 0 20 20" 
                      fill="currentColor"
                    >
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                  
                  {specialitiesDropdownOpen && (
                    <div className="dropdown-menu">
                      <div className="dropdown-header">
                        <span>Select Medical Specialties</span>
                        {specialities.length > 0 && (
                          <button
                            type="button"
                            className="clear-all-btn"
                            onClick={() => setSpecialities([])}
                          >
                            Clear All
                          </button>
                        )}
                      </div>
                      <div className="dropdown-options">
                        {specialitiesOptions.map((speciality) => (
                          <label 
                            key={speciality} 
                            className="dropdown-option"
                            data-testid="speciality-option"
                          >
                            <input
                              type="checkbox"
                              checked={specialities.includes(speciality)}
                              onChange={() => handleSpecialityToggle(speciality)}
                              className="option-checkbox"
                            />
                            <span className="option-text">{speciality}</span>
                            <svg 
                              className={`checkmark ${specialities.includes(speciality) ? 'visible' : ''}`}
                              viewBox="0 0 20 20" 
                              fill="currentColor"
                            >
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Sort By Filter */}
              <div className="filter-group">
                <label className="filter-label">
                  <svg className="filter-icon" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M3 3a1 1 0 000 2h11a1 1 0 100-2H3zM3 7a1 1 0 000 2h7a1 1 0 100-2H3zM3 11a1 1 0 100 2h4a1 1 0 100-2H3z" />
                  </svg>
                  Sort By
                </label>
                <select 
                  onChange={handleSortChange} 
                  value={sortOption}
                  className="filter-select"
                >
                  <option value="">Best Match</option>
                  <option value="fees">💰 Fees (Low to High)</option>
                  <option value="experience">⭐ Experience (High to Low)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="search-bar">
            <div className="search-input-wrapper">
              <svg className="search-icon" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
              </svg>
              <input
                type="text"
                placeholder="Search for doctors, specialties, or locations..."
                value={searchQuery}
                onChange={handleSearch}
                data-testid="autocomplete-input"
                className="search-input"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Doctor Results Section */}
      <section className="results-section">
        <div className="results-header">
          <h3 className="results-title">
            {filteredDoctors.length > 0 
              ? `${filteredDoctors.length} Doctor${filteredDoctors.length === 1 ? '' : 's'} Found` 
              : 'No doctors found'}
          </h3>
          {filteredDoctors.length > 0 && (
            <p className="results-subtitle">Choose from our verified healthcare professionals</p>
          )}
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner">
              <div className="spinner-ring"></div>
              <div className="spinner-ring"></div>
              <div className="spinner-ring"></div>
            </div>
            <p className="loading-text">Finding the best doctors for you...</p>
          </div>
        ) : displayedDoctors.length > 0 ? (
          <>
            <div className="doctor-grid">
              {displayedDoctors.map((doctor) => (
                <div key={doctor.id} className="doctor-card" data-testid="doctor-card">
                  <div className="doctor-card-header">
                    <img src={doctor.photo} alt={doctor.name} className="doctor-photo" />
                    <div className="doctor-rating">
                      <div className="rating-stars">⭐⭐⭐⭐⭐</div>
                      <span className="rating-text">4.8 (127)</span>
                    </div>
                  </div>
                  
                  <div className="doctor-info">
                    <h3 data-testid="doctor-name" className="doctor-name">{doctor.name}</h3>
                    
                    <div className="speciality-tags" data-testid="doctor-specialty">
                      {doctor.specialities && Array.isArray(doctor.specialities) ? (
                        doctor.specialities.map((spec, index) => (
                          <span key={index} className="speciality-tag">
                            {spec.name}
                          </span>
                        ))
                      ) : (
                        <span className="speciality-tag">
                          General Medicine
                        </span>
                      )}
                    </div>
                    
                    <div className="doctor-details">
                      <div className="detail-item">
                        <svg className="detail-icon" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" />
                        </svg>
                        <span data-testid="doctor-experience">{doctor.experience} years experience</span>
                      </div>
                      
                      <div className="detail-item">
                        <svg className="detail-icon" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                          <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                        </svg>
                        <span className="fees-amount">₹{doctor.fees}</span>
                      </div>
                      
                      <div className="detail-item">
                        <svg className="detail-icon" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        <span className="clinic-info">
                          {doctor.clinic?.name || 'Clinic'}, {doctor.clinic?.address?.locality || 'Location'}
                        </span>
                      </div>
                    </div>

                    <div className="consult-types">
                      {doctor.video_consult && (
                        <span className="consult-badge video">
                          <svg className="badge-icon" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                          </svg>
                          Video Consult
                        </span>
                      )}
                      {doctor.in_clinic && (
                        <span className="consult-badge clinic">
                          <svg className="badge-icon" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm3 5a1 1 0 011-1h4a1 1 0 110 2H8a1 1 0 01-1-1zm0 3a1 1 0 011-1h4a1 1 0 110 2H8a1 1 0 01-1-1z" clipRule="evenodd" />
                          </svg>
                          In Clinic
                        </span>
                      )}
                    </div>

                    <div className="card-actions">
                      <button className="btn-primary">
                        Book Appointment
                        <svg className="btn-icon" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </button>
                      <button className="btn-secondary">View Profile</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Loading More Indicator */}
            {loadingMore && (
              <div className="loading-more">
                <div className="loading-spinner-more">
                  <div className="spinner-ring-more"></div>
                  <div className="spinner-ring-more"></div>
                  <div className="spinner-ring-more"></div>
                </div>
                <p className="loading-more-text">Loading more doctors...</p>
              </div>
            )}
            
            {/* End of Results Indicator */}
            {!hasMoreDoctors && displayedDoctors.length > 0 && (
              <div className="end-of-results">
                <p>You've seen all {filteredDoctors.length} doctors!</p>
              </div>
            )}
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3>No doctors found</h3>
            <p>Try adjusting your search criteria or filters to find more results.</p>
            <button className="btn-primary" onClick={() => {
              setSearchQuery('');
              setConsultType('');
              setSpecialities([]);
              setSortOption('');
            }}>
              Clear All Filters
            </button>
          </div>
        )}
      </section>
  </div>

  );
};

export default App;
