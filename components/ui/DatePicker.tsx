import { Feather } from "@expo/vector-icons"
import React, { useEffect, useState } from "react"
import { Animated, FlatList, Modal, ScrollView, Text, TouchableOpacity, View } from "react-native"
import { useSafeAreaInsets } from 'react-native-safe-area-context'

interface DatePickerProps {
  value: Date
  onChange: (date: Date) => void
  label?: string
  placeholder?: string
  error?: string
  className?: string
  containerClassName?: string
  labelClassName?: string
  disabled?: boolean
  format?: string
  // New: allow matching external Input styles
  triggerClassName?: string
  textClassName?: string
}

// Helper functions for date manipulation
const getDaysInMonth = (year: number, month: number): number => {
  return new Date(year, month + 1, 0).getDate()
}

const getMonthName = (month: number): string => {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ]
  return months[month]
}

const generateYears = (currentYear: number): number[] => {
  // Show years from current year down to 1950 (most recent first) - reduced range for better performance
  const start = new Date().getFullYear()
  const end = 1950
  const years: number[] = []
  for (let y = start; y >= end; y--) {
    years.push(y)
  }
  return years
}

export const DatePicker = ({
  value,
  onChange,
  label,
  placeholder = "Select date",
  error,
  className,
  containerClassName,
  labelClassName,
  disabled = false,
  format,
  triggerClassName,
  textClassName,
}: DatePickerProps) => {
  const [showModal, setShowModal] = useState(false)
  const [selectedDate, setSelectedDate] = useState(value || new Date())
  const [currentMonth, setCurrentMonth] = useState(selectedDate.getMonth())
  const [currentYear, setCurrentYear] = useState(selectedDate.getFullYear())
  const [view, setView] = useState<"calendar" | "month" | "year">("calendar")
  const insets = useSafeAreaInsets()

  // Animation values - simplified for performance
  const slideAnim = new Animated.Value(0)
  const fadeAnim = new Animated.Value(0)

  useEffect(() => {
    if (value) {
      setSelectedDate(value)
      setCurrentMonth(value.getMonth())
      setCurrentYear(value.getFullYear())
    }
  }, [value])

  // Update selectedDate when currentMonth or currentYear changes
  useEffect(() => {
    if (selectedDate) {
      const newDate = new Date(currentYear, currentMonth, selectedDate.getDate())
      setSelectedDate(newDate)
    }
  }, [currentMonth, currentYear])

  useEffect(() => {
    if (showModal) {
      // Simplified animation for better performance
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start()
      Animated.timing(slideAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start()
    } else {
      slideAnim.setValue(0)
      fadeAnim.setValue(0)
    }
  }, [showModal])

  const formatDate = (date: Date): string => {
    if (format) {
      return date.toLocaleDateString()
    }
    const day = date.getDate().toString().padStart(2, '0')
    const month = (date.getMonth() + 1).toString().padStart(2, '0')
    const year = date.getFullYear()
    return `${day}/${month}/${year}`
  }

  // Removed button animation for better performance

  const handleDaySelect = (day: number) => {
    const newDate = new Date(currentYear, currentMonth, day)
    setSelectedDate(newDate)
  }

  const handleMonthSelect = (month: number) => {
    setCurrentMonth(month)
    setView("calendar")
  }

  const handleYearSelect = (year: number) => {
    setCurrentYear(year)
    setView("month") // Go to month view after selecting year
  }

  const handleConfirm = () => {
    setShowModal(false)
    onChange(selectedDate)
  }

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11)
      setCurrentYear(currentYear - 1)
    } else {
      setCurrentMonth(currentMonth - 1)
    }
  }

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0)
      setCurrentYear(currentYear + 1)
    } else {
      setCurrentMonth(currentMonth + 1)
    }
  }

  const renderCalendarHeader = () => {
    return (
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <TouchableOpacity 
          onPress={handlePrevMonth} 
          style={{ 
            width: 40, 
            height: 40, 
            alignItems: 'center', 
            justifyContent: 'center', 
            borderRadius: 20, 
            backgroundColor: '#f3f4f6',
          }}
        >
          <Feather name="chevron-left" size={20} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => setView("month")} 
          style={{ 
            flexDirection: 'row', 
            alignItems: 'center', 
            paddingHorizontal: 16, 
            paddingVertical: 8, 
            borderRadius: 20, 
            backgroundColor: '#ffffff', 
            borderWidth: 1, 
            borderColor: '#e5e7eb',
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#000000', marginRight: 8 }}>
            {getMonthName(currentMonth)} {currentYear}
          </Text>
          <Feather name="chevron-down" size={16} color="#666" />
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={handleNextMonth} 
          style={{ 
            width: 40, 
            height: 40, 
            alignItems: 'center', 
            justifyContent: 'center', 
            borderRadius: 20, 
            backgroundColor: '#f3f4f6',
          }}
        >
          <Feather name="chevron-right" size={20} color="#000" />
        </TouchableOpacity>
      </View>
    )
  }

  const renderDayNames = () => {
    const dayNames = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
    return (
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16, paddingHorizontal: 8 }}>
        {dayNames.map((day) => (
          <View key={day} style={{ width: 40, height: 32, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: '#6b7280', fontWeight: '500', fontSize: 14 }}>{day}</Text>
          </View>
        ))}
      </View>
    )
  }

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentYear, currentMonth)
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay()
    const days = []

    // Add empty spaces for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(null)
    }

    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i)
    }

    // Calculate rows needed
    const rows = Math.ceil(days.length / 7)
    const totalCells = rows * 7

    // Add empty spaces to complete the last row
    while (days.length < totalCells) {
      days.push(null)
    }

    // Group days into rows
    const rows_array = []
    for (let i = 0; i < rows; i++) {
      rows_array.push(days.slice(i * 7, (i + 1) * 7))
    }

    return (
      <View style={{ marginBottom: 24 }}>
        {rows_array.map((row, rowIndex) => (
          <View key={`row-${rowIndex}`} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
            {row.map((day, dayIndex) => {
              if (day === null) {
                return <View key={`empty-${dayIndex}`} style={{ width: 40, height: 40 }} />
              }

              const isSelected =
                selectedDate.getDate() === day &&
                selectedDate.getMonth() === currentMonth &&
                selectedDate.getFullYear() === currentYear

              const isToday =
                new Date().getDate() === day &&
                new Date().getMonth() === currentMonth &&
                new Date().getFullYear() === currentYear

              return (
                <TouchableOpacity
                  key={`day-${day}`}
                  onPress={() => handleDaySelect(day)}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: isSelected 
                      ? '#000000' 
                      : isToday 
                        ? '#e5e7eb' 
                        : 'transparent',
                    borderWidth: isToday ? 2 : 0,
                    borderColor: isToday ? '#9ca3af' : 'transparent',
                  }}
                >
                  <Text
                    style={{
                      fontWeight: '500',
                      color: isSelected 
                        ? '#ffffff' 
                        : isToday 
                          ? '#000000' 
                          : '#374151',
                      fontSize: 16,
                    }}
                  >
                    {day}
                  </Text>
                </TouchableOpacity>
              )
            })}
          </View>
        ))}
      </View>
    )
  }

  const renderMonthSelector = () => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

    return (
      <View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <TouchableOpacity 
            onPress={() => setView("calendar")} 
            style={{ 
              width: 40, 
              height: 40, 
              alignItems: 'center', 
              justifyContent: 'center', 
              borderRadius: 20, 
              backgroundColor: '#f3f4f6',
            }}
          >
            <Feather name="chevron-left" size={20} color="#000" />
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => setView("year")}
            style={{ 
              paddingHorizontal: 16, 
              paddingVertical: 8, 
              borderRadius: 20, 
              backgroundColor: '#ffffff', 
              borderWidth: 1, 
              borderColor: '#e5e7eb',
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: '600', color: '#000000' }}>
              {currentYear}
            </Text>
          </TouchableOpacity>

          <View style={{ width: 40 }} />
        </View>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 24 }}>
          {months.map((month, index) => {
            const isSelected = currentMonth === index
            const isCurrentMonth = new Date().getMonth() === index && new Date().getFullYear() === currentYear

            return (
              <TouchableOpacity
                key={month}
                onPress={() => handleMonthSelect(index)}
                style={{
                  width: '23%',
                  height: 56,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 12,
                  marginHorizontal: '1%',
                  borderRadius: 12,
                  backgroundColor: isSelected 
                    ? '#000000' 
                    : isCurrentMonth 
                      ? '#e5e7eb' 
                      : '#f3f4f6',
                  borderWidth: isCurrentMonth ? 2 : 0,
                  borderColor: isCurrentMonth ? '#9ca3af' : 'transparent',
                  elevation: isSelected ? 4 : 0,
                  shadowColor: isSelected ? '#000' : 'transparent',
                  shadowOffset: isSelected ? { width: 0, height: 2 } : { width: 0, height: 0 },
                  shadowOpacity: isSelected ? 0.2 : 0,
                  shadowRadius: isSelected ? 6 : 0,
                }}
              >
                <Text
                  style={{
                    fontWeight: '500',
                    color: isSelected 
                      ? '#ffffff' 
                      : isCurrentMonth 
                        ? '#000000' 
                        : '#374151',
                    fontSize: 16,
                  }}
                >
                  {month}
                </Text>
              </TouchableOpacity>
            )
          })}
        </View>
      </View>
    )
  }

  const renderYearSelector = () => {
    const years = generateYears(new Date().getFullYear())

    return (
      <View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <TouchableOpacity 
            onPress={() => setView("calendar")} 
            style={{ 
              width: 40, 
              height: 40, 
              alignItems: 'center', 
              justifyContent: 'center', 
              borderRadius: 20, 
              backgroundColor: '#f3f4f6',
            }}
          >
            <Feather name="chevron-left" size={20} color="#000" />
          </TouchableOpacity>

          <Text style={{ fontSize: 18, fontWeight: '600', color: '#000000' }}>
            Select Year
          </Text>

          <View style={{ width: 40 }} />
        </View>

        <FlatList
          data={years}
          numColumns={3}
          showsVerticalScrollIndicator={false}
          style={{ maxHeight: 300 }}
          contentContainerStyle={{ paddingBottom: 16 }}
          keyExtractor={(item) => item.toString()}
          renderItem={({ item }) => {
            const isSelected = selectedDate.getFullYear() === item
            const isCurrentYear = new Date().getFullYear() === item

            return (
              <TouchableOpacity
                onPress={() => handleYearSelect(item)}
                style={{
                  width: '30%',
                  height: 56,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 12,
                  marginHorizontal: '1.5%',
                  borderRadius: 12,
                  backgroundColor: isSelected 
                    ? '#000000' 
                    : isCurrentYear 
                      ? '#e5e7eb' 
                      : '#f3f4f6',
                  borderWidth: isCurrentYear ? 2 : 0,
                  borderColor: isCurrentYear ? '#9ca3af' : 'transparent',
                }}
              >
                <Text
                  style={{
                    fontWeight: '500',
                    color: isSelected 
                      ? '#ffffff' 
                      : isCurrentYear 
                        ? '#000000' 
                        : '#374151',
                    fontSize: 16,
                  }}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            )
          }}
        />
      </View>
    )
  }

  return (
    <View style={{ marginBottom: 1 }} className={containerClassName}>
      {label && (
        <Text style={{ fontSize: 14, fontWeight: '300', color: '#000000', marginBottom: 8 }} className={labelClassName}>
          {label}
        </Text>
      )}

      <TouchableOpacity
        onPress={() => {
          if (!disabled) {
            setShowModal(true)
          }
        }}
          // na here i dey change border
          style={{ 
            flexDirection: 'row', 
            alignItems: 'center', 
            borderWidth: 1, 
            borderColor: error ? '#ef4444' : '#e5e7eb', 
            borderRadius: 15, 
            backgroundColor: '#ffffff',
            minHeight: 56,
       
            
            opacity: disabled ? 0.5 : 1,
          }}
          className={triggerClassName}
        >
          <Text
            style={{ 
              flex: 1, 
              paddingVertical: 16, 
              paddingHorizontal: 16, 
              fontSize: 14, 
              fontWeight: '500', 
              color: value ? '#374151' : '#9ca3af'
            }}
            className={textClassName}
          >
            {value ? formatDate(value) : placeholder}
          </Text>
          <View style={{ paddingRight: 16 }}>
            <Feather name="calendar" size={20} color="#666" />
          </View>
        </TouchableOpacity>

      {error && <Text style={{ fontSize: 12, color: '#dc2626', marginTop: 8, fontWeight: '500' }}>{error}</Text>}

      <Modal visible={showModal} transparent animationType="none">
        <Animated.View 
          style={{ 
            flex: 1, 
            justifyContent: 'flex-end', 
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            opacity: fadeAnim 
          }}
        >
          <Animated.View 
            style={{
              backgroundColor: '#ffffff',
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              padding: 24,
              paddingBottom: Math.max(insets.bottom, 24),
              transform: [
                { 
                  translateY: slideAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [300, 0],
                  })
                }
              ],
              maxHeight: '90%'
            }}
          >
            {view === "calendar" && (
              <>
                {renderCalendarHeader()}
                {renderDayNames()}
                {renderCalendarDays()}
                <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 16 }}>
                  <TouchableOpacity 
                    onPress={() => setShowModal(false)} 
                    style={{ 
                      paddingVertical: 12, 
                      paddingHorizontal: 24, 
                      borderRadius: 12, 
                      backgroundColor: '#f3f4f6' 
                    }}
                  >
                    <Text style={{ fontWeight: '600', color: '#374151' }}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    onPress={handleConfirm} 
                    className="bg-primary-100"
                    style={{ 
                      paddingVertical: 12, 
                      paddingHorizontal: 24, 
                      borderRadius: 12, 
           
                    }}
                  >
                    <Text className="text-white" style={{ fontWeight: '600' }}>Confirm</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
            {view === "month" && renderMonthSelector()}
            {view === "year" && renderYearSelector()}
          </Animated.View>
        </Animated.View>
      </Modal>
    </View>
  )
}



